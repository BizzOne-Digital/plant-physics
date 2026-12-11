"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { formatMoney } from "@/lib/utils";
import { buttonClass } from "@/components/ui/Button";
import { QuantitySelector } from "./QuantitySelector";

export function CartView() {
  const { items, remove, setQty } = useCart();
  const hydrated = useHydrated();
  if (!hydrated) return <div className="skeleton h-64" role="status" aria-label="Loading cart" />;
  if (!items.length)
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-12 text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-ink text-gold"><ShoppingBag className="size-9" aria-hidden /></span>
        <h2 className="mt-6 font-display text-2xl font-bold">Your cart is empty</h2>
        <p className="mt-2 text-muted">Explore our herbal collection to find something you love.</p>
        <Link href="/products" className={buttonClass("red", "lg", "mt-8")}>Continue Shopping</Link>
      </div>
    );
  const currency = items[0].currency;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <ul className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white px-6">
        {items.map((i) => (
          <li key={i.productId} className="flex gap-5 py-6">
            <Link href={`/products/${i.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-mist sm:size-28">
              {i.image && <Image src={i.image} alt={i.name} fill sizes="112px" className="object-cover" />}
            </Link>
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href={`/products/${i.slug}`} className="font-display text-lg font-bold hover:text-brand-red">{i.name}</Link>
                <p className="text-sm text-muted">{formatMoney(i.priceInMinorUnits, i.currency)} each</p>
                {i.isDemo && <p className="mt-1 text-xs font-semibold text-brand-red">Demo product — not purchasable in production</p>}
              </div>
              <div className="flex items-center gap-5">
                <QuantitySelector value={i.quantity} max={Math.min(i.stock, 10)} onChange={(q) => setQty(i.productId, q)} label={i.name} />
                <span className="w-20 text-right font-bold">{formatMoney(i.priceInMinorUnits * i.quantity, i.currency)}</span>
                <button onClick={() => remove(i.productId)} className="text-muted hover:text-brand-red" aria-label={`Remove ${i.name}`}><Trash2 className="size-5" /></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-2xl bg-ink p-7 text-white lg:sticky lg:top-28">
        <h2 className="font-display text-xl font-bold">Order Summary</h2>
        <div className="mt-6 flex justify-between text-white/75"><span>Subtotal</span><span className="font-semibold text-white">{formatMoney(cartSubtotal(items), currency)}</span></div>
        <div className="mt-3 flex justify-between text-white/75"><span>Shipping</span><span>Calculated at checkout</span></div>
        <div className="mt-6 border-t border-white/15 pt-5 font-display text-lg font-bold flex justify-between"><span>Estimated total</span><span className="text-gold">{formatMoney(cartSubtotal(items), currency)}</span></div>
        <Link href="/checkout" className={buttonClass("red", "lg", "mt-8 w-full")}>Proceed to Checkout</Link>
        <Link href="/products" className="mt-4 block text-center text-sm font-semibold text-white/70 hover:text-gold">Continue Shopping</Link>
      </aside>
    </div>
  );
}
