import Image from "next/image";
import { CalendarDays, Check } from "lucide-react";
import type { Service } from "@/config/services";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;
  return (
    <section id={service.id} className={cn("scroll-mt-28 py-16 lg:py-24", flip ? "bg-white" : "bg-ivory")} aria-labelledby={`${service.id}-title`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className={cn("relative", flip && "lg:order-2")}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_40px_80px_-45px_rgba(0,0,0,0.7)]">
            <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <span className="absolute -bottom-5 left-6 rounded-lg bg-ink px-5 py-3 font-display text-sm font-bold tracking-widest text-gold uppercase shadow-lg">0{index + 1}</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Our Therapies</p>
          <h2 id={`${service.id}-title`} className="h-section mt-3">{service.title}</h2>
          <span className="gold-rule mt-5" aria-hidden />
          <p className="mt-7 text-[17px] leading-relaxed text-ink/80">{service.description}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[15px] font-medium">
                <span className="grid size-6 place-items-center rounded-full bg-gold text-ink"><Check className="size-3.5" aria-hidden /></span>
                {h}
              </li>
            ))}
          </ul>
          <ButtonLink href={`/booking?service=${service.id}`} variant="red" size="lg" className="mt-10">
            <CalendarDays className="size-5" aria-hidden /> Book Appointment
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
