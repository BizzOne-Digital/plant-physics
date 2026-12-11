import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GallerySection } from "@/components/home/GallerySection";
import { getGallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside Plant Physics — our space, botanicals and wellness experience.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <>
      <PageHero image="/images/about/herbal-wellness.webp" eyebrow="Gallery" title={<>Inside <span className="font-serif italic text-gold">Plant Physics</span></>} crumbs={[{ name: "Gallery", path: "/gallery" }]} />
      {items.length ? (
        <GallerySection showHeading={false} />
      ) : (
        <section className="bg-ivory py-24 text-center"><p className="text-muted">Gallery images are coming soon.</p></section>
      )}
    </>
  );
}
