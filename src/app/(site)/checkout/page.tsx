import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { storeConfig } from "@/config/store";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  const isProd = process.env.NODE_ENV === "production";
  const enabled = Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET && process.env.MONGODB_URI) && (!isProd || storeConfig.flatShippingInMinorUnits != null);
  return (
    <section className="bg-ivory py-14 lg:py-20">
      <div className="container-x">
        <h1 className="h-section">Checkout</h1>
        <p className="mt-3 text-muted">Guest checkout — no account required.</p>
        <span className="gold-rule mb-10 mt-5" aria-hidden />
        <CheckoutForm countries={[...storeConfig.shippingCountries]} checkoutEnabled={enabled} />
      </div>
    </section>
  );
}
