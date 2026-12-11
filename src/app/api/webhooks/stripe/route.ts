import type Stripe from "stripe";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { env } from "@/lib/env";
import { getStripe } from "@/lib/stripe";
import { layout, sendMail } from "@/lib/mail";
import { formatMoney } from "@/lib/utils";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { WebhookEvent } from "@/models/WebhookEvent";
import { PRODUCT_TAG } from "@/lib/products";
import { siteConfig } from "@/config/site";

const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe || !env.stripeWebhookSecret) return json({ error: "Stripe not configured" }, 503);
  const signature = req.headers.get("stripe-signature");
  if (!signature) return json({ error: "Missing signature" }, 400);

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), signature, env.stripeWebhookSecret);
  } catch (e) {
    console.warn("[stripe] signature verification failed:", (e as Error).message);
    return json({ error: "Invalid signature" }, 400);
  }

  try {
    await connectDB();
    if (await WebhookEvent.exists({ providerEventId: event.id })) return json({ received: true, duplicate: true });

    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const s = event.data.object as Stripe.Checkout.Session;
        if (s.payment_status === "paid") await markPaid(s);
        break;
      }
      case "checkout.session.async_payment_failed": {
        const s = event.data.object as Stripe.Checkout.Session;
        await Order.updateOne({ stripeSessionId: s.id, paymentStatus: { $ne: "paid" } }, { paymentStatus: "failed" });
        break;
      }
      case "checkout.session.expired": {
        const s = event.data.object as Stripe.Checkout.Session;
        await Order.updateOne({ stripeSessionId: s.id, paymentStatus: "unpaid" }, { paymentStatus: "expired", orderStatus: "cancelled" });
        break;
      }
    }

    await WebhookEvent.create({ providerEventId: event.id, eventType: event.type }).catch((e) => {
      if (e?.code !== 11000) throw e; // concurrent duplicate is fine
    });
    return json({ received: true });
  } catch (e) {
    console.error("[stripe] webhook processing failed:", (e as Error).message);
    return json({ error: "Processing failed" }, 500); // Stripe will retry
  }
}

async function markPaid(s: Stripe.Checkout.Session) {
  const paymentIntentId = typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id;
  // Atomic transition: only the first delivery flips the order to paid.
  const order = await Order.findOneAndUpdate(
    { stripeSessionId: s.id, paymentStatus: { $ne: "paid" } },
    { paymentStatus: "paid", orderStatus: "processing", stripePaymentIntentId: paymentIntentId, stockDeducted: true, total: s.amount_total ?? undefined },
    { new: true },
  );
  if (!order) return;

  await Promise.all(
    order.items.map((i) => Product.updateOne({ _id: i.productId }, [{ $set: { stock: { $max: [0, { $subtract: ["$stock", i.quantity ?? 0] }] } } }], { updatePipeline: true })),
  );
  revalidateTag(PRODUCT_TAG, "max");

  const itemRows: [string, string][] = order.items.map((i) => [`${i.name} × ${i.quantity}`, formatMoney(i.lineTotalInMinorUnits ?? 0, order.currency)]);
  const totals: [string, string][] = [["Total paid", formatMoney(order.total, order.currency)]];
  const a = order.shippingAddress;
  const address = [a?.line1, a?.line2, `${a?.city}, ${a?.state} ${a?.postalCode}`, a?.country].filter(Boolean).join("\n");
  await Promise.all([
    sendMail({
      to: env.businessEmail,
      subject: `New paid order ${order.orderReference}`,
      html: layout("New paid order", [["Reference", order.orderReference], ["Customer", order.customerDetails?.name ?? ""], ["Email", order.customerDetails?.email ?? ""], ["Phone", order.customerDetails?.phone ?? ""], ["Ship to", address], ...itemRows, ...totals]),
    }),
    order.customerDetails?.email &&
      sendMail({
        to: order.customerDetails.email,
        subject: `Order confirmation ${order.orderReference} — ${siteConfig.name}`,
        html: layout("Thank you for your order", [["Reference", order.orderReference], ...itemRows, ...totals, ["Ship to", address]], "Your payment was received and your order is being prepared. We'll be in touch with shipping updates."),
      }),
  ]);
}
