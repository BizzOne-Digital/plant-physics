import Image from "next/image";
import Link from "next/link";
import type { PublicProduct } from "@/types";
import { categoryLabel } from "@/config/store";
import { formatMoney, cn } from "@/lib/utils";
import { AddToCartButton } from "./AddToCartButton";
import { StockBadge } from "./StockBadge";

export function ProductCard({ product, dark = false }: { product: PublicProduct; dark?: boolean }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500 hover:-translate-y-1",
        dark ? "border-white/10 bg-charcoal hover:border-gold/50" : "border-black/[0.07] bg-white hover:border-gold/60 hover:shadow-[0_25px_50px_-30px_rgba(0,0,0,0.45)]",
      )}
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-mist" tabIndex={-1} aria-hidden>
        <Image src={product.images[0] ?? "/images/products/product-placeholder.webp"} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        {product.comingSoon && <span className="absolute right-3 top-3 rounded-md bg-gold px-2.5 py-1 text-[11px] font-bold tracking-wider text-ink uppercase">Coming Soon</span>}
        {product.isDemo && <span className="absolute left-3 top-3 rounded-md bg-ink/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-gold uppercase">Demo · Not for sale</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className={cn("text-xs font-semibold tracking-[0.15em] uppercase", dark ? "text-gold" : "text-gold-deep")}>{categoryLabel(product.category)}</p>
        <h3 className={cn("mt-2 font-display text-lg font-bold leading-snug", dark ? "text-white" : "text-ink")}>
          <Link href={`/products/${product.slug}`} className="hover:text-brand-red">{product.name}</Link>
        </h3>
        <div className="mt-3 flex items-center justify-between gap-3">
          {product.comingSoon ? (
            <span className={cn("text-sm font-semibold", dark ? "text-white/70" : "text-muted")}>Price coming soon</span>
          ) : (
            <>
              <span className={cn("font-display text-xl font-extrabold", dark ? "text-white" : "text-ink")}>{formatMoney(product.priceInMinorUnits, product.currency)}</span>
              <StockBadge stock={product.stock} dark={dark} />
            </>
          )}
        </div>
        <div className="mt-auto grid gap-2 pt-5">
          {product.comingSoon ? (
            <Link href="/#newsletter" className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-gold text-sm font-bold text-ink transition hover:bg-gold-bright">Get Notified</Link>
          ) : (
            <AddToCartButton product={product} compact className="w-full whitespace-nowrap" />
          )}
          <Link href={`/products/${product.slug}`} className={cn("inline-flex h-10 items-center justify-center rounded-lg border text-sm font-bold transition", dark ? "border-white/20 text-white hover:border-gold hover:text-gold" : "border-ink/15 text-ink hover:border-ink")}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
