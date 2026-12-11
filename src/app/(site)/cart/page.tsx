import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Your Cart", robots: { index: false }, alternates: { canonical: "/cart" } };

export default function CartPage() {
  return (
    <section className="bg-ivory py-14 lg:py-20">
      <div className="container-x">
        <h1 className="h-section">Your Cart</h1>
        <span className="gold-rule mb-10 mt-5" aria-hidden />
        <CartView />
      </div>
    </section>
  );
}
