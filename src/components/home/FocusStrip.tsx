import { Leaf, Activity, Apple, HeartPulse } from "lucide-react";

const items = [
  { icon: Leaf, label: "Personalized Wellness" },
  { icon: Activity, label: "Movement & Mobility" },
  { icon: Apple, label: "Nutritional Support" },
  { icon: HeartPulse, label: "Whole-Body Wellbeing" },
];

export function FocusStrip() {
  return (
    <section aria-label="Our wellness focus" className="border-y border-gold/20 bg-charcoal text-white">
      <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label }, i) => (
          <li key={label} className={`flex items-center justify-center gap-4 px-3 py-7 sm:py-8 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""} ${i === 2 ? "lg:border-l lg:border-white/10" : ""}`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
              <Icon className="size-6" strokeWidth={1.6} aria-hidden />
            </span>
            <span className="font-display text-sm font-semibold leading-snug sm:text-base">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
