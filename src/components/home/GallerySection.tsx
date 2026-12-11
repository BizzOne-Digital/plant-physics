import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getGallery } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Renders nothing until the admin adds gallery images. */
export async function GallerySection({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const all = await getGallery();
  if (!all.length) return null;
  const items = limit ? all.slice(0, limit) : all;
  return (
    <section className="bg-ivory py-20 lg:py-28" aria-labelledby={showHeading ? "gallery-title" : undefined}>
      <div className="container-x">
        {showHeading && <SectionHeading eyebrow="Gallery" title={<span id="gallery-title">Inside Plant Physics</span>} description="A glimpse of our space, botanicals and wellness experience." />}
        <ul className={cn("grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4", showHeading && "mt-12")}>
          {items.map((g, i) => (
            <Reveal key={g.id} delay={(i % 4) * 0.05}>
              <li>
                <figure className="group relative aspect-square overflow-hidden rounded-2xl bg-mist">
                  <Image src={g.image} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  {(g.title || g.caption) && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                      {g.title && <p className="font-display font-bold">{g.title}</p>}
                      {g.caption && <p className="text-sm text-white/80">{g.caption}</p>}
                    </figcaption>
                  )}
                </figure>
              </li>
            </Reveal>
          ))}
        </ul>
        {limit && all.length > limit && (
          <div className="mt-12 text-center">
            <ButtonLink href="/gallery" variant="dark">View Full Gallery <ArrowRight className="size-4" aria-hidden /></ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
