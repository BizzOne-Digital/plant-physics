"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { useLockBody } from "@/hooks/useLockBody";
import { useEscape } from "@/hooks/useEscape";
import { formatMoney } from "@/lib/utils";
import { buttonClass } from "@/components/ui/Button";
import { QuantitySelector } from "./QuantitySelector";

export function CartDrawer() {
  const { items, isOpen, close, remove, setQty } = useCart();
  const hydrated = useHydrated();
  useLockBody(isOpen);
  useEscape(isOpen, close);
  const list = hydrated ? items : [];
  const currency = list[0]?.currency ?? "usd";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/40 bg-ink px-6 py-5 text-white">
              <h2 className="font-display text-lg font-bold">Your Cart</h2>
              <button onClick={close} aria-label="Close cart" className="rounded-full p-2 hover:bg-white/10" autoFocus>
                <X className="size-5" />
              </button>
            </div>
            {list.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="grid size-20 place-items-center rounded-full bg-ink text-gold">
                  <ShoppingBag className="size-9" />
                </div>
                <p className="font-display text-xl font-bold">Your cart is empty</p>
                <p className="text-sm text-muted">Explore our herbal collection to begin.</p>
                <Link href="/products" onClick={close} className={buttonClass("red", "md")}>Continue Shopping</Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-black/10 overflow-y-auto px-6">
                  {list.map((i) => (
                    <li key={i.productId} className="flex gap-4 py-5">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-mist">
                        {i.image && <Image src={i.image} alt="" fill sizes="80px" className="object-cover" />}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <Link href={`/products/${i.slug}`} onClick={close} className="font-semibold leading-snug hover:text-brand-red">{i.name}</Link>
                          <button onClick={() => remove(i.productId)} className="text-muted hover:text-brand-red" aria-label={`Remove ${i.name}`}><X className="size-4" /></button>
                        </div>
                        <p className="text-sm text-muted">{formatMoney(i.priceInMinorUnits, i.currency)}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <QuantitySelector value={i.quantity} max={Math.min(i.stock, 10)} onChange={(q) => setQty(i.productId, q)} small label={i.name} />
                          <span className="font-bold">{formatMoney(i.priceInMinorUnits * i.quantity, i.currency)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4 border-t border-black/10 bg-white p-6">
                  <div className="flex justify-between font-display text-lg font-bold">
                    <span>Subtotal</span>
                    <span>{formatMoney(cartSubtotal(list), currency)}</span>
                  </div>
                  <p className="text-xs text-muted">Shipping and final totals are confirmed at checkout.</p>
                  <Link href="/checkout" onClick={close} className={buttonClass("red", "lg", "w-full")}>Proceed to Checkout</Link>
                  <Link href="/cart" onClick={close} className={buttonClass("outline-dark", "md", "w-full")}>View Cart</Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
