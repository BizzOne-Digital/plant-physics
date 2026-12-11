import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getSiteContent } from "@/lib/content";

export async function AboutSection() {
  const { about } = await getSiteContent();
  return (
    <section className="bg-ivory py-20 lg:py-28" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[14/11] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
            <Image src={about.image} alt={about.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          {about.secondaryImage && <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-xl border-4 border-ivory shadow-xl sm:block lg:-right-10">
            <div className="relative aspect-[6/5]">
              <Image src={about.secondaryImage} alt={about.secondaryImageAlt} fill sizes="224px" className="object-cover" />
            </div>
          </div>}
          <div className="absolute -left-4 -top-4 -z-10 size-32 rounded-2xl border-2 border-gold" aria-hidden />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title" className="h-section mt-3">
            {about.title} {about.titleAccent && <span className="font-serif font-semibold italic text-gold-deep">{about.titleAccent}</span>}
          </h2>
          <span className="gold-rule mt-5" aria-hidden />
          <p className="mt-7 text-[17px] leading-relaxed text-ink/80">{about.body1}</p>
          {about.body2 && <p className="mt-5 text-[17px] leading-relaxed text-ink/80">{about.body2}</p>}
          <ButtonLink href="/services" variant="dark" size="lg" className="mt-10">
            Learn About Our Services <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
