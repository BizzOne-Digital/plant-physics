import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ClearCartOnMount } from "@/components/cart/ClearCartOnMount";
import { connectDB } from "@/lib/db";
import { isDbConfigured } from "@/lib/env";
import { Order } from "@/models/Order";

export const metadata: Metadata = { title: "Order Received", robots: { index: false } };

async function OrderStatus({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" && /^PPO-[A-Z0-9-]{6,30}$/.test(sp.ref) ? sp.ref : null;
  let status: string | null = null;
  if (ref && isDbConfigured()) {
    try {
      await connectDB();
      // Only the non-sensitive payment status is read and shown.
      const o = await Order.findOne({ orderReference: ref }, "paymentStatus").lean();
      status = o?.paymentStatus ?? null;
    } catch {}
  }
  const paid = status === "paid";
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-gold/50 bg-white p-10 text-center shadow-xl">
      <span className="mx-auto grid size-20 place-items-center rounded-full bg-gold text-ink">
        {paid ? <CheckCircle2 className="size-10" aria-hidden /> : <Clock className="size-10" aria-hidden />}
      </span>
      <h1 className="mt-6 font-display text-3xl font-extrabold">{paid ? "Thank You for Your Order" : "We're Confirming Your Payment"}</h1>
      <p className="mt-4 text-[17px] text-ink/80">
        {paid
          ? "Your payment was received and your order is being prepared. A confirmation email will follow."
          : "Your payment is being confirmed with our payment provider. You will receive an email once it is complete. There is no need to pay again."}
      </p>
      {ref && <p className="mt-6 inline-block rounded-lg bg-ivory px-5 py-3 font-mono text-sm">Order reference: <strong>{ref}</strong></p>}
      <div className="mt-8"><ButtonLink href="/products" variant="red">Continue Shopping</ButtonLink></div>
    </div>
  );
}

export default function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <section className="bg-ivory py-20">
      <div className="container-x">
        <ClearCartOnMount />
        <Suspense fallback={<div className="skeleton mx-auto h-80 max-w-2xl" />}>
          <OrderStatus searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
