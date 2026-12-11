import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function PageHero({ title, eyebrow, description, image, crumbs }: { title: React.ReactNode; eyebrow?: string; description?: string; image: string; crumbs: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i < all.length - 1 ? <Link href={c.path} className="hover:text-gold">{c.name}</Link> : <span aria-current="page" className="text-gold">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow-gold mt-8">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl font-display font-extrabold leading-[1.05]" style={{ fontSize: "clamp(2.2rem, 1.3rem + 3.4vw, 4rem)" }}>{title}</h1>
        <span className="mt-6 block h-[3px] w-20 rounded-full bg-brand-red" aria-hidden />
        {description && <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/75">{description}</p>}
      </div>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </section>
  );
}
