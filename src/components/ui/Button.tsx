import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "red" | "gold" | "outline-gold" | "dark" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-lg font-display font-bold tracking-wide transition-all duration-300 will-change-transform active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";
const variants: Record<Variant, string> = {
  red: "bg-brand-red text-white shadow-[0_10px_30px_-10px_rgba(200,16,46,0.7)] hover:bg-brand-red-dark hover:-translate-y-0.5",
  gold: "bg-gold text-ink hover:bg-gold-bright hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(245,197,24,0.7)]",
  "outline-gold": "border border-gold/80 text-white hover:bg-gold hover:text-ink",
  dark: "bg-ink text-white hover:bg-charcoal hover:-translate-y-0.5",
  "outline-dark": "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:text-brand-red",
};
const sizes: Record<Size, string> = { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-[15px]", lg: "h-14 px-8 text-base" };

export function buttonClass(variant: Variant = "red", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({ variant, size, className, children, ...props }: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, children, ...props }: Common & ComponentProps<"button">) {
  return (
    <button className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
