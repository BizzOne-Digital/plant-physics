import { Types } from "mongoose";
import { checkoutSchema } from "@/lib/validation";
import { clientIp, fail, ok, readJson, validationFail } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { connectDB } from "@/lib/db";
import { env, isDbConfigured, isStripeConfigured } from "@/lib/env";
import { getStripe } from "@/lib/stripe";
import { makeReference } from "@/lib/utils";
import { Product } from "@/models/Product";
import { Order } from "@/models/Order";
import { storeConfig } from "@/config/store";
import { siteConfig } from "@/config/site";

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req)}`, 10, 10 * 60_000)) return fail("Too many requests. Please try again shortly.", 429);
  if (!isDbConfigured() || !isStripeConfigured()) return fail("Online checkout is not available yet. Please contact us to order.", 503);
  if (env.isProduction && storeConfig.flatShippingInMinorUnits == null)
    return fail("Online checkout is not available yet. Shipping has not been configured.", 503);

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return fail("Invalid request.");
  }
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return validationFail(parsed.error);
  const { customer, shipping, items, website } = parsed.data;
  if (website) return fail("Invalid request.");

  // Merge duplicate lines
  const qty = new Map<string, number>();
  for (const i of items) qty.set(i.productId, Math.min((qty.get(i.productId) ?? 0) + i.quantity, storeConfig.maxQuantityPerItem));

  try {
    await connectDB();
    // Authoritative, uncached read of current price and stock.
    const products = await Product.find(
      { _id: { $in: [...qty.keys()].map((id) => new Types.ObjectId(id)) }, isActive: true },
      "name slug priceInMinorUnits currency stock isDemo comingSoon images",
    ).lean();

    const problems: string[] = [];
    const lines = [...qty.entries()].map(([id, quantity]) => {
      const p = products.find((x) => String(x._id) === id);
      if (!p) {
        problems.push("One of the products in your cart is no longer available.");
        return null;
      }
      if (p.comingSoon) problems.push(`${p.name} is coming soon and is not available to order yet.`);
      if (p.isDemo && env.isProduction) problems.push(`${p.name} is a demo product and cannot be purchased.`);
      if (p.currency !== storeConfig.currency) problems.push(`${p.name} is not available in the store currency.`);
      if (p.stock < quantity) problems.push(p.stock > 0 ? `Only ${p.stock} of ${p.name} available.` : `${p.name} is out of stock.`);
      return { p, quantity };
    });
    if (problems.length) return fail(problems.join(" "), 409);

    const valid = lines.filter((l): l is NonNullable<typeof l> => l !== null);
    const orderItems = valid.map(({ p, quantity }) => ({
      productId: p._id,
      name: p.name,
      slug: p.slug,
      unitPriceInMinorUnits: p.priceInMinorUnits,
      quantity,
      lineTotalInMinorUnits: p.priceInMinorUnits * quantity,
    }));
    const subtotal = orderItems.reduce((s, i) => s + i.lineTotalInMinorUnits, 0);
    const shippingCost = storeConfig.flatShippingInMinorUnits ?? 0;
    const tax = 0; // Configure Stripe Tax before launch if required.
    const orderReference = makeReference("PPO");

    const order = await Order.create({
      orderReference,
      customerDetails: customer,
      shippingAddress: shipping,
      items: orderItems,
      subtotal,
      shipping: shippingCost,
      tax,
      total: subtotal + shippingCost + tax,
      currency: storeConfig.currency,
      paymentStatus: "unpaid",
      orderStatus: "pending",
    });

    const stripe = getStripe()!;
    const origin = siteConfig.url.replace(/\/$/, "");
    const session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        customer_email: customer.email,
        client_reference_id: orderReference,
        metadata: { orderReference, orderId: String(order._id) },
        payment_intent_data: { metadata: { orderReference } },
        line_items: valid.map(({ p, quantity }) => ({
          quantity,
          price_data: {
            currency: storeConfig.currency,
            unit_amount: p.priceInMinorUnits,
            product_data: { name: p.name, images: p.images?.[0]?.startsWith("http") ? [p.images[0]] : undefined },
          },
        })),
        shipping_options:
          storeConfig.flatShippingInMinorUnits != null
            ? [{ shipping_rate_data: { display_name: "Standard shipping", type: "fixed_amount", fixed_amount: { amount: shippingCost, currency: storeConfig.currency } } }]
            : undefined,
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
        success_url: `${origin}/checkout/success?ref=${orderReference}`,
        cancel_url: `${origin}/checkout/cancel?ref=${orderReference}`,
      },
      { idempotencyKey: `checkout-${orderReference}` },
    );
    await Order.updateOne({ _id: order._id }, { stripeSessionId: session.id });
    return ok({ url: session.url, orderReference });
  } catch (e) {
    console.error("[checkout]", (e as Error).message);
    return fail("We couldn't start checkout. Please try again.", 500);
  }
}
