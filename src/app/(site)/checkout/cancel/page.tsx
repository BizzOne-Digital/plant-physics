import type { Metadata } from "next";
import { XCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Checkout Cancelled", robots: { index: false } };

export default function CancelPage() {
  return (
    <section className="bg-ivory py-20">
      <div className="container-x">
        <div className="mx-auto max-w-2xl rounded-2xl border border-black/10 bg-white p-10 text-center">
          <XCircle className="mx-auto size-16 text-brand-red" aria-hidden />
          <h1 className="mt-6 font-display text-3xl font-extrabold">Checkout Cancelled</h1>
          <p className="mt-4 text-ink/80">Your payment was not completed and you have not been charged. Your cart has been saved.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/checkout" variant="red">Return to Checkout</ButtonLink>
            <ButtonLink href="/products" variant="outline-dark">Continue Shopping</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
