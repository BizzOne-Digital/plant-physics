import { Mail } from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Reveal } from "@/components/animations/Reveal";

export function NewsletterSection() {
  return (
    <section id="newsletter" className="scroll-mt-28 bg-charcoal py-20 text-white" aria-labelledby="newsletter-title">
      <Reveal className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div className="flex items-start gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold text-ink"><Mail className="size-6" aria-hidden /></span>
          <div>
            <h2 id="newsletter-title" className="font-display text-3xl font-extrabold">Stay Connected With Plant Physics</h2>
            <p className="mt-3 text-white/65">Sign up to hear about wellness tips, new products, and updates from our team.</p>
          </div>
        </div>
        <NewsletterForm />
      </Reveal>
    </section>
  );
}
