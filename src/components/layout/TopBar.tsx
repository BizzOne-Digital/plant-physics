import { Clock, Mail, Phone, Sprout } from "lucide-react";
import { siteConfig } from "@/config/site";
import { businessHours, getSiteContent } from "@/lib/content";

export async function TopBar() {
  const h = businessHours(await getSiteContent());
  const hours = h ? `${h.open} – ${h.close}` : null;
  return (
    <div className="bg-gold text-ink">
      <div className="container-x flex h-9 items-center justify-between gap-4 text-[12.5px] font-semibold">
        <p className="flex items-center gap-1.5">
          <Sprout className="size-3.5" aria-hidden /> {siteConfig.tagline}
        </p>
        <div className="flex items-center gap-5 sm:gap-7">
          <span className="hidden items-center gap-1.5 md:flex">
            <Clock className="size-3.5" aria-hidden /> {siteConfig.openingDaysShort}
            {hours ? `: ${hours}` : ""}
          </span>
          <a href={siteConfig.contact.phoneHref} className="flex items-center gap-1.5 hover:underline">
            <Phone className="size-3.5" aria-hidden /> <span className="hidden sm:inline">{siteConfig.contact.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a href={`mailto:${siteConfig.contact.email}`} className="hidden items-center gap-1.5 hover:underline lg:flex">
            <Mail className="size-3.5" aria-hidden /> {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </div>
  );
}
