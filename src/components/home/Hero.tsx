"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ShoppingCart } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { SiteContent } from "@/config/content-defaults";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ hero }: { hero: SiteContent["hero"] }) {
  const reduce = useReducedMotion();
  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-ink text-white md:min-h-[680px] lg:min-h-[720px]" aria-labelledby="hero-title">
      <motion.div className="absolute inset-0 -z-10" initial={reduce ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
        <picture>
          {hero.mobileImage && <source media="(max-width: 767px)" srcSet={hero.mobileImage} />}
          <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="object-cover object-[70%_center]" />
        </picture>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20 max-md:bg-gradient-to-t max-md:via-ink/75" aria-hidden />
      <div className="absolute -left-24 -top-24 -z-10 size-72 rounded-full border-[18px] border-brand-red/70 opacity-60 blur-[1px]" aria-hidden />

      <div className="container-x py-20">
        <div className="max-w-2xl">
          <motion.p {...item(0.1)} className="eyebrow-gold flex items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden /> {hero.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="mt-6 font-display font-extrabold leading-[1.02] tracking-tight" style={{ fontSize: "clamp(2.4rem, 1.2rem + 4.6vw, 4.75rem)" }}>
            <motion.span {...item(0.25)} className="block text-gold">{hero.title}</motion.span>
            <motion.span {...item(0.4)} className="mt-2 block text-white" style={{ fontSize: "0.72em" }}>
              {hero.subtitle} {hero.subtitleAccent && <span className="font-serif font-semibold italic text-gold-bright">{hero.subtitleAccent}</span>}
            </motion.span>
          </h1>
          <motion.span
            className="mt-7 block h-[3px] w-24 origin-left rounded-full bg-brand-red"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            aria-hidden
          />
          <motion.p {...item(0.6)} className="mt-7 max-w-xl text-[16px] leading-relaxed text-white/80 sm:text-[17px]">
            {hero.description}
          </motion.p>
          <motion.div {...item(0.75)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/booking" variant="red" size="lg">
              <CalendarDays className="size-5" aria-hidden /> Book Appointment <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/products" variant="outline-gold" size="lg">
              <ShoppingCart className="size-5" aria-hidden /> Shop Products <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
            </ButtonLink>
          </motion.div>
          <motion.div {...item(0.9)} className="mt-6">
            <Link
              href="/booking?package=silver"
              className="group inline-flex w-full items-center justify-between gap-4 rounded-xl border-2 border-[#b8f02a] bg-[#b8f02a] px-5 py-3.5 text-ink shadow-[0_0_30px_rgba(184,240,42,0.25)] transition hover:bg-[#c9ff3d] sm:w-auto"
            >
              <span className="font-display text-2xl leading-none font-extrabold tracking-tight uppercase">Got Pain?</span>
              <span className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm font-bold text-[#b8f02a]">
                Silver Package $150 <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
