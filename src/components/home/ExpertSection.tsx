import Image from "next/image";
import { Leaf, UserRound } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { LogoMark } from "@/components/ui/Logo";
import { getSiteContent } from "@/lib/content";

export async function ExpertSection() {
  const { expert } = await getSiteContent();
  const manager = { name: expert.name, title: expert.title, photo: expert.photo };
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28" aria-labelledby="expert-title">
      <div className="container-x grid items-center gap-12 md:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[380px]">
          <div className="absolute -inset-3 rounded-[28px] border border-gold/60" aria-hidden />
          <div className="relative aspect-[5/6] overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal to-ink">
            {manager.photo ? (
              <Image src={manager.photo} alt={`Portrait of ${manager.name}`} fill sizes="380px" className="object-cover" />
            ) : (
              // Placeholder until the client supplies an approved portrait. No stock person is shown.
              <div className="flex h-full flex-col items-center justify-center gap-4 text-white/60">
                <span className="grid size-28 place-items-center rounded-full border border-gold/40 bg-white/5">
                  <UserRound className="size-14 text-gold/80" strokeWidth={1.2} aria-hidden />
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase">Portrait coming soon</span>
              </div>
            )}
          </div>
          <LogoMark className="absolute -bottom-6 -right-6 h-16 w-20 drop-shadow-lg" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Meet Our Expert</p>
          <h2 id="expert-title" className="h-section mt-3">{manager.name}</h2>
          <p className="mt-2 font-serif text-2xl font-semibold italic text-gold-deep">{manager.title}</p>
          <span className="gold-rule mt-5" aria-hidden />
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ink/80">
            {expert.bio}
          </p>
          {expert.quote && <div className="mt-8 flex max-w-md items-start gap-4 rounded-xl border border-gold/40 bg-ivory p-5">
            <Leaf className="mt-0.5 size-6 shrink-0 text-gold-deep" aria-hidden />
            <p className="text-[15px] text-ink/80">{expert.quote}</p>
          </div>}
        </Reveal>
      </div>
    </section>
  );
}
