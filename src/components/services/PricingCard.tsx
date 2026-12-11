import Link from "next/link";
import { Check, Gem, Crown, Leaf, ArrowRight } from "lucide-react";
import type { WellnessPackage } from "@/config/services";
import { formatMoney, cn } from "@/lib/utils";

const styles = {
  silver: {
    card: "bg-gradient-to-b from-white via-[#eceef0] to-[#d9dcdf] text-ink border-[#c4c8cc]",
    icon: Leaf,
    iconWrap: "bg-ink text-white",
    price: "text-ink",
    btn: "bg-ink text-white hover:bg-charcoal",
    check: "text-ink",
    muted: "text-ink/70",
  },
  gold: {
    card: "bg-gradient-to-b from-gold-bright via-gold to-gold-deep text-ink border-gold-deep shadow-[0_30px_60px_-30px_rgba(201,162,39,0.9)]",
    icon: Crown,
    iconWrap: "bg-ink text-gold",
    price: "text-ink",
    btn: "bg-brand-red text-white hover:bg-brand-red-dark",
    check: "text-ink",
    muted: "text-ink/75",
  },
  platinum: {
    card: "bg-gradient-to-b from-charcoal to-ink text-white border-gold/60",
    icon: Gem,
    iconWrap: "bg-gold text-ink",
    price: "text-gold",
    btn: "bg-gold text-ink hover:bg-gold-bright",
    check: "text-gold",
    muted: "text-white/70",
  },
} as const;

export function PricingCard({ pkg }: { pkg: WellnessPackage }) {
  const s = styles[pkg.style] ?? styles.silver;
  const Icon = s.icon;
  return (
    <article className={cn("relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl", s.card, pkg.highlight && "lg:-translate-y-4")}>
      {pkg.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-red px-4 py-1 text-xs font-bold tracking-wider text-white uppercase">Most Popular</span>}
      <div className="flex items-center gap-4">
        <span className={cn("grid size-12 place-items-center rounded-xl", s.iconWrap)}><Icon className="size-6" aria-hidden /></span>
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide">{pkg.name}</h3>
          <p className={cn("text-xs font-bold tracking-[0.2em] uppercase", s.muted)}>Package</p>
        </div>
      </div>
      <p className={cn("mt-8 font-display text-5xl font-extrabold", s.price)}>{formatMoney(pkg.priceInMinorUnits)}</p>
      <ul className="mt-8 flex-1 space-y-3.5">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px]">
            <Check className={cn("mt-0.5 size-5 shrink-0", s.check)} aria-hidden /> {f}
          </li>
        ))}
      </ul>
      <Link href={`/booking?package=${pkg.id}`} className={cn("group/btn mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-lg font-display font-bold transition", s.btn)}>
        Book This Package <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
        <span className="sr-only"> — {pkg.name}</span>
      </Link>
    </article>
  );
}
