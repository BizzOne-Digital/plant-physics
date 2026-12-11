import { getServices } from "@/lib/content";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export async function ServicesSection() {
  const services = await getServices();
  return (
    <section className="bg-ivory py-20 lg:py-28" aria-labelledby="services-title">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <SectionHeading eyebrow="Our Services" title={<span id="services-title">A Complete Herbal Wellness Experience</span>} />
          <Reveal delay={0.1}>
            <p className="max-w-xl text-[17px] leading-relaxed text-muted lg:ml-auto">
              Explore our personalized wellness services designed around holistic care, movement, nutrition, and botanical traditions.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
