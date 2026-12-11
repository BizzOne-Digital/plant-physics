"use client";
import Image from "next/image";
import Link from "next/link";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Lock, ShoppingBag } from "lucide-react";
import { checkoutSchema, type CheckoutInput } from "@/lib/validation";
import { cartSubtotal, useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { postJson } from "@/lib/client-api";
import { formatMoney } from "@/lib/utils";
import { toast } from "@/store/toast";
import { Field, a11y } from "@/components/forms/Field";
import { Button, buttonClass } from "@/components/ui/Button";

type Err = { message?: string } | undefined;

export function CheckoutForm({ countries, checkoutEnabled }: { countries: string[]; checkoutEnabled: boolean }) {
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { shipping: { country: countries[0] ?? "US", line2: "" }, items: [] },
  });

  if (!hydrated) return <div className="skeleton h-96" role="status" aria-label="Loading checkout" />;
  if (!items.length)
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-12 text-center">
        <ShoppingBag className="mx-auto size-12 text-gold-deep" aria-hidden />
        <h2 className="mt-4 font-display text-2xl font-bold">Your cart is empty</h2>
        <Link href="/products" className={buttonClass("red", "lg", "mt-8")}>Continue Shopping</Link>
      </div>
    );

  const currency = items[0].currency;
  const onSubmit = async (values: CheckoutInput) => {
    const res = await postJson<{ url: string }>("/api/checkout", { ...values, items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) });
    if (res.ok && res.data.url) {
      window.location.assign(res.data.url); // Stripe hosted Checkout
      return;
    }
    if (!res.ok) {
      if (res.fieldErrors) for (const [k, m] of Object.entries(res.fieldErrors)) setError(k as FieldPath<CheckoutInput>, { message: m[0] });
      toast.error(res.error);
    }
  };

  const e = (path: string): string | undefined => {
    const parts = path.split(".");
    let cur: unknown = errors;
    for (const p of parts) cur = (cur as Record<string, unknown> | undefined)?.[p];
    return (cur as Err)?.message;
  };
  const text = (path: FieldPath<CheckoutInput>, label: string, opts: { auto?: string; type?: string; span?: boolean; required?: boolean } = {}) => {
    const id = path.replace(/\./g, "-");
    return (
      <Field id={id} label={label} required={opts.required !== false} error={e(path)} className={opts.span ? "sm:col-span-2" : undefined}>
        <input type={opts.type ?? "text"} autoComplete={opts.auto} className="field" {...a11y(id, e(path))} {...register(path)} />
      </Field>
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-10 lg:grid-cols-[1fr_400px]">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
      <div className="space-y-8">
        <fieldset className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
          <legend className="sr-only">Contact information</legend>
          <h2 className="font-display text-xl font-bold">Contact Information</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {text("customer.name", "Full name", { auto: "name", span: true })}
            {text("customer.email", "Email address", { auto: "email", type: "email" })}
            {text("customer.phone", "Phone number", { auto: "tel", type: "tel" })}
          </div>
        </fieldset>
        <fieldset className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
          <legend className="sr-only">Shipping address</legend>
          <h2 className="font-display text-xl font-bold">Shipping Address</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {text("shipping.line1", "Street address", { auto: "address-line1", span: true })}
            {text("shipping.line2", "Apartment, suite (optional)", { auto: "address-line2", span: true, required: false })}
            {text("shipping.city", "City", { auto: "address-level2" })}
            {text("shipping.state", "State", { auto: "address-level1" })}
            {text("shipping.postalCode", "Postal code", { auto: "postal-code" })}
            <Field id="shipping-country" label="Country" required error={e("shipping.country")}>
              <select className="field" autoComplete="country" {...a11y("shipping-country", e("shipping.country"))} {...register("shipping.country")}>
                {countries.map((c) => <option key={c} value={c}>{new Intl.DisplayNames(["en"], { type: "region" }).of(c) ?? c}</option>)}
              </select>
            </Field>
          </div>
        </fieldset>
      </div>
      <aside className="h-fit rounded-2xl bg-ink p-7 text-white lg:sticky lg:top-28">
        <h2 className="font-display text-xl font-bold">Order Summary</h2>
        <ul className="mt-6 space-y-4">
          {items.map((i) => (
            <li key={i.productId} className="flex items-center gap-4">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-white/10">
                {i.image && <Image src={i.image} alt="" fill sizes="56px" className="object-cover" />}
                <span className="absolute -right-0 -top-0 grid size-5 place-items-center rounded-bl-md bg-gold text-[11px] font-bold text-ink">{i.quantity}</span>
              </div>
              <span className="flex-1 text-sm">{i.name}</span>
              <span className="text-sm font-semibold">{formatMoney(i.priceInMinorUnits * i.quantity, i.currency)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-white/75">
          <div className="flex justify-between"><span>Subtotal</span><span className="text-white">{formatMoney(cartSubtotal(items), currency)}</span></div>
          <div className="flex justify-between"><span>Shipping &amp; taxes</span><span>Shown on secure payment page</span></div>
        </div>
        {checkoutEnabled ? (
          <Button type="submit" variant="red" size="lg" className="mt-8 w-full" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 className="size-5 animate-spin" aria-hidden /> Redirecting…</> : <><Lock className="size-4" aria-hidden /> Continue to Secure Payment</>}
          </Button>
        ) : (
          <p className="mt-8 rounded-lg border border-gold/40 bg-white/5 p-4 text-sm text-white/80" role="status">
            Online payments are not yet available. Please <Link href="/contact" className="font-semibold text-gold underline">contact us</Link> to place an order.
          </p>
        )}
        <p className="mt-4 text-center text-xs text-white/50">Payments are processed securely by Stripe. Card details never touch our servers. Prices and stock are verified before payment.</p>
      </aside>
    </form>
  );
}
