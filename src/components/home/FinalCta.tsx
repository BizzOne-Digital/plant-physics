import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getSiteContent } from "@/lib/content";

export async function FinalCta({ title: titleProp, text: textProp, showShop = true }: { title?: string; text?: string; showShop?: boolean }) {
  const { cta } = await getSiteContent();
  const title = titleProp ?? cta.title;
  const text = textProp ?? cta.text;
  return (
    <section className="relative isolate overflow-hidden py-28 text-white lg:py-36" aria-labelledby="cta-title">
      <Image src={cta.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-ink/75" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" aria-hidden />
      <Reveal className="container-x text-center">
        <p className="eyebrow-gold">Begin Today</p>
        <h2 id="cta-title" className="mx-auto mt-4 max-w-3xl font-display font-extrabold leading-[1.08]" style={{ fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)" }}>{title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">{text}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <ButtonLink href="/booking" variant="red" size="lg"><CalendarDays className="size-5" aria-hidden /> Book Appointment</ButtonLink>
          {showShop && <ButtonLink href="/products" variant="outline-gold" size="lg">Explore Our Products <ArrowRight className="size-4" aria-hidden /></ButtonLink>}
        </div>
      </Reveal>
    </section>
  );
}
