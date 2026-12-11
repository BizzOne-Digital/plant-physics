import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/config/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services#${service.id}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-gold/0 bg-ink shadow-[0_20px_40px_-25px_rgba(0,0,0,0.6)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.75)]"
    >
      <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-white">{service.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">{service.short}</p>
        <span className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-gold">
          <span className="grid size-9 place-items-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="size-4" aria-hidden />
          </span>
          Learn more
        </span>
      </div>
    </Link>
  );
}
