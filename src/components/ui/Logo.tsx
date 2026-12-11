import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden fill="none">
      <path d="M32 46C22 40 8 34 4 14c10 2 22 8 28 32Z" fill="#F5C518" />
      <path d="M32 46c10-6 24-12 28-32-10 2-22 8-28 32Z" fill="#F5C518" />
      <path d="M32 44c-6-6-9-14-6-24 2 6 5 10 6 24Z" fill="#C9A227" />
      <path d="M32 44c6-6 9-14 6-24-2 6-5 10-6 24Z" fill="#C9A227" />
      <path d="M32 30c-5-6-6-14 0-28 6 14 5 22 0 28Z" fill="#C8102E" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3 text-white", className)} aria-label="Plant Physics — home">
      <LogoMark className={compact ? "h-9 w-12" : "h-9 w-12 sm:h-11 sm:w-14"} />
      <span className="leading-none">
        <span className="block font-display text-[1.05rem] sm:text-[1.35rem] font-extrabold tracking-[0.04em] uppercase">
          Plant Physics<sup className="ml-0.5 text-[0.5em] align-super">&reg;</sup>
        </span>
        <span className="mt-1 hidden sm:block text-[0.62rem] font-semibold tracking-[0.24em] text-white/75 uppercase">Herbal Health &amp; Wellness Spa</span>
      </span>
    </Link>
  );
}
