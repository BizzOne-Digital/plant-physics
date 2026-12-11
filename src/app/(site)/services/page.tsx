import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { PackagesSection } from "@/components/home/PackagesSection";
import { FaqAccordion } from "@/components/services/FaqAccordion";
import { FinalCta } from "@/components/home/FinalCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPackages, getServices } from "@/lib/content";
import { formatMoney } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services & Prices",
  description: "Explore Plant Physics nerve, physical, nutritional and herbal wellness services, plus Silver, Gold and Platinum wellness packages from $150.",
  alternates: { canonical: "/services" },
};

const faqsFor = (packageText: string) => [
  { q: "How do I book an appointment?", a: <>Use our <Link href="/booking" className="font-semibold text-brand-red underline">online booking form</Link> to choose a therapy, package and preferred date and time. Our team will contact you to confirm your appointment. You can also call us at {siteConfig.contact.phoneDisplay}.</> },
  { q: "What wellness packages are available?", a: `We currently offer: ${packageText}. Each package is described in the pricing section above.` },
  { q: "Can I choose a specific therapy?", a: "Yes. When booking, you can select the specific therapy you are interested in, or choose a package-based appointment." },
  { q: "How can I contact Plant Physics?", a: <>Call us at <a href={siteConfig.contact.phoneHref} className="font-semibold text-brand-red underline">{siteConfig.contact.phoneDisplay}</a>, email <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-brand-red underline">{siteConfig.contact.email}</a>, or message us on WhatsApp. We are open {siteConfig.openingDays}.</> },
  { q: "Where can I explore herbal products?", a: <>Visit our <Link href="/products" className="font-semibold text-brand-red underline">Products page</Link> to browse the herbal collection.</> },
];

export default async function ServicesPage() {
  const [services, packages] = await Promise.all([getServices(), getPackages()]);
  const faqs = faqsFor(packages.map((p) => `${p.name} (${formatMoney(p.priceInMinorUnits)})`).join(", "));
  return (
    <>
      <PageHero
        image="/images/banners/services-banner.webp"
        eyebrow="Services & Prices"
        title={<>Personalized Wellness, <span className="font-serif italic text-gold">Naturally.</span></>}
        description="Complementary wellness services and packages, designed around you. Explore each service below and request your preferred appointment."
        crumbs={[{ name: "Services & Prices", path: "/services" }]}
      />
      {services.map((s, i) => <ServiceDetail key={s.id} service={s} index={i} />)}
      <PackagesSection id="prices" eyebrow="Pricing" />
      <section className="bg-ivory py-20 lg:py-28" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Frequently Asked Questions</span>} description="Quick answers to common questions. If you need more help, our team is happy to assist." />
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <FinalCta title="Ready to Begin?" text="Request your appointment today and our team will contact you to confirm your preferred date and time." showShop={false} />
    </>
  );
}
