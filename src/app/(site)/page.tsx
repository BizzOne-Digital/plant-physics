import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FocusStrip } from "@/components/home/FocusStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ExpertSection } from "@/components/home/ExpertSection";
import { FinalCta } from "@/components/home/FinalCta";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { GallerySection } from "@/components/home/GallerySection";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Plant Physics | Herbal Wellness, Therapies & Natural Products" },
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const content = await getSiteContent();
  return (
    <>
      <Hero hero={content.hero} />
      <FocusStrip />
      <ServicesSection />
      <PackagesSection />
      <ProductsSection />
      <AboutSection />
      <ExpertSection />
      <GallerySection limit={8} />
      <FinalCta />
      <NewsletterSection />
    </>
  );
}
