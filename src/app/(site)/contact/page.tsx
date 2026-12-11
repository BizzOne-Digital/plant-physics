import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { siteConfig } from "@/config/site";
import { businessHours, getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Plant Physics by phone, email or WhatsApp. Open Monday to Friday. Send us a message and our team will get back to you.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const h = businessHours(content);
  const hours = h ? `${h.open} – ${h.close}` : null;
  const cards = [
    { icon: Phone, title: "Phone", value: siteConfig.contact.phoneDisplay, href: siteConfig.contact.phoneHref, cta: "Call now" },
    { icon: Mail, title: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, cta: "Send an email" },
    { icon: MessageCircle, title: "WhatsApp", value: siteConfig.contact.whatsappDisplay, href: siteConfig.contact.whatsappHref, cta: "Chat on WhatsApp", external: true },
    { icon: CalendarDays, title: "Opening Days", value: content.business.openingDays, sub: hours ?? undefined },
  ];
  return (
    <>
      <PageHero
        image="/images/banners/contact-banner.webp"
        eyebrow="Contact Us"
        title={<>Let&apos;s Begin Your <span className="font-serif italic text-gold">Wellness Journey.</span></>}
        description="Questions about our services, packages or products? Reach out and our team will be happy to help."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ icon: Icon, title, value, href, cta, external, sub }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:border-gold">
                  <span className="grid size-12 place-items-center rounded-xl bg-ink text-gold"><Icon className="size-6" aria-hidden /></span>
                  <h2 className="mt-5 text-sm font-bold tracking-widest text-muted uppercase">{title}</h2>
                  <p className="mt-1 break-all font-display text-lg font-bold">{value}</p>
                  {sub && <p className="text-sm text-muted">{sub}</p>}
                  {href && (
                    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-4 inline-block text-sm font-bold text-brand-red hover:underline">
                      {cta}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ContactForm />
            <div className="flex flex-col justify-center rounded-2xl bg-ink p-8 text-white sm:p-10">
              <p className="eyebrow-gold">Prefer to talk?</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold">We&apos;re here to help.</h2>
              <p className="mt-4 text-white/70">Call or message us on WhatsApp during opening days and a member of our team will assist you.</p>
              <div className="mt-8 flex flex-col gap-3">
                <a href={siteConfig.contact.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-red font-bold hover:bg-brand-red-dark"><Phone className="size-4" aria-hidden /> {siteConfig.contact.phoneDisplay}</a>
                <a href={siteConfig.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-gold/70 font-bold hover:bg-gold hover:text-ink"><MessageCircle className="size-4" aria-hidden /> WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
