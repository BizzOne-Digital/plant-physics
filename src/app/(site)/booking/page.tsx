import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, ShieldCheck, CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BookingForm } from "@/components/booking/BookingForm";
import { BookingSkeleton } from "@/components/booking/BookingSkeleton";
import { siteConfig } from "@/config/site";
import { businessHours, getPackages, getServices, getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Request a Plant Physics wellness appointment. Choose your therapy, package and preferred weekday time — our team will contact you to confirm.",
  alternates: { canonical: "/booking" },
};

export default async function BookingPage() {
  const [services, packages, content] = await Promise.all([getServices(), getPackages(), getSiteContent()]);
  const timezone = content.business.timezone || process.env.BUSINESS_TIMEZONE || null;
  const serviceOptions = [...services.map((s) => ({ id: s.id, label: s.title })), { id: "package", label: "Package-based appointment" }];
  return (
    <>
      <PageHero
        image="/images/banners/booking-banner.webp"
        eyebrow="Book Appointment"
        title={<>Request Your <span className="font-serif italic text-gold">Wellness Session</span></>}
        description="Select your therapy and package, then tell us when suits you. We'll be in touch to confirm your appointment."
        crumbs={[{ name: "Book Appointment", path: "/booking" }]}
      />
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          <Suspense fallback={<BookingSkeleton />}>
            <BookingForm timezone={timezone} services={serviceOptions} packages={packages} hours={businessHours(content)} openingDays={content.business.openingDays} />
          </Suspense>
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {[
              { icon: CalendarCheck, title: "How it works", text: "Submit your request and our team will contact you to confirm your appointment date and time." },
              { icon: ShieldCheck, title: "Your privacy", text: "We only ask for contact details. Please don't share medical records or sensitive health information." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-black/10 bg-white p-6">
                <Icon className="size-6 text-gold-deep" aria-hidden />
                <h2 className="mt-3 font-display text-lg font-bold">{title}</h2>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-ink p-6 text-white">
              <Phone className="size-6 text-gold" aria-hidden />
              <h2 className="mt-3 font-display text-lg font-bold">Prefer to call?</h2>
              <a href={siteConfig.contact.phoneHref} className="mt-2 block font-display text-xl font-extrabold text-gold hover:underline">{siteConfig.contact.phoneDisplay}</a>
              <p className="mt-1 text-sm text-white/60">{content.business.openingDays}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
