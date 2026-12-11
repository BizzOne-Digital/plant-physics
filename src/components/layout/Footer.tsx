import Link from "next/link";
import { cacheLife } from "next/cache";
import { Clock, Mail, MessageCircle, Phone, CalendarDays, Send, Images } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/config/site";
import { businessHours, getSiteContent } from "@/lib/content";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function Footer() {
  const content = await getSiteContent();
  const h = businessHours(content);
  const hours = h ? `${h.open} – ${h.close}` : null;
  return (
    <footer className="border-t-2 border-gold bg-ink text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
            A personalized herbal wellness experience bringing together botanical traditions, nutrition, movement, and whole-body wellbeing.
          </p>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/70 transition hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-gold">Contact Us</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-white/75">
            <li><a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 hover:text-gold"><Phone className="size-4 text-gold" aria-hidden /> {siteConfig.contact.phoneDisplay}</a></li>
            <li><a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="size-4 shrink-0 text-gold" aria-hidden /> {siteConfig.contact.email}</a></li>
            <li><a href={siteConfig.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold"><MessageCircle className="size-4 text-gold" aria-hidden /> WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-gold">Opening Hours</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-white/75">
            <li className="flex items-center gap-3"><CalendarDays className="size-4 text-gold" aria-hidden /> {content.business.openingDays}</li>
            <li className="flex items-center gap-3"><Clock className="size-4 text-gold" aria-hidden /> {hours ?? "Hours available on request"}</li>
            <li><Link href="/gallery" className="flex items-center gap-3 hover:text-gold"><Images className="size-4 text-gold" aria-hidden /> Gallery</Link></li>
            <li><Link href="/#newsletter" className="flex items-center gap-3 hover:text-gold"><Send className="size-4 text-gold" aria-hidden /> Join our newsletter</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/50">
          <p className="mb-3 max-w-4xl leading-relaxed">{siteConfig.disclaimer}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; <CopyrightYear /> {siteConfig.name}. All rights reserved.</p>
            <nav aria-label="Legal" className="flex flex-wrap gap-5">
              <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
              <Link href="/shipping-returns" className="hover:text-gold">Shipping &amp; Returns</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
