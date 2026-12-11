import { Sprout } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function ComingSoon({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`mx-auto max-w-xl rounded-2xl border p-10 text-center ${dark ? "border-gold/30 bg-white/[0.03] text-white" : "border-gold/40 bg-white"}`}>
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold text-ink"><Sprout className="size-8" aria-hidden /></span>
      <h3 className="mt-6 font-display text-2xl font-bold">Our herbal collection is coming soon</h3>
      <p className={`mt-3 ${dark ? "text-white/65" : "text-muted"}`}>We are preparing our botanical products. In the meantime, book a wellness session or reach out to ask about availability.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/booking" variant="red">Book Appointment</ButtonLink>
        <ButtonLink href="/contact" variant={dark ? "outline-gold" : "outline-dark"}>Contact Us</ButtonLink>
      </div>
    </div>
  );
}
