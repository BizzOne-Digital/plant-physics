import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={dark ? "eyebrow-gold" : "eyebrow"}>{eyebrow}</p>}
      <Tag className={cn("h-section mt-3", dark ? "text-white" : "text-ink")}>{title}</Tag>
      <span className={cn("gold-rule mt-5", align === "center" && "mx-auto", dark && "bg-gold")} aria-hidden />
      {description && <p className={cn("mt-5 text-[16px] leading-relaxed sm:text-[17px]", dark ? "text-white/70" : "text-muted")}>{description}</p>}
    </Reveal>
  );
}
