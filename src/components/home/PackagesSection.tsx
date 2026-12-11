import { getPackages } from "@/lib/content";
import { PricingCard } from "@/components/services/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export async function PackagesSection({ id = "packages", eyebrow = "Our Packages" }: { id?: string; eyebrow?: string }) {
  const packages = await getPackages();
  return (
    <section id={id} className="relative overflow-hidden bg-white py-20 lg:py-28" aria-labelledby={`${id}-title`}>
      <div className="pointer-events-none absolute -right-40 top-10 size-[480px] rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <SectionHeading align="center" eyebrow={eyebrow} title={<span id={`${id}-title`}>Choose Your Wellness Experience</span>} description="Three thoughtfully designed packages. Select the one that suits you and request your preferred appointment time." />
        <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1} className="h-full">
              <PricingCard pkg={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
