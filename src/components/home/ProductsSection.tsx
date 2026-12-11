import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeaturedProductsList } from "./FeaturedProducts";
import { ProductGridSkeleton } from "@/components/products/ProductSkeleton";

export function ProductsSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-28" aria-labelledby="shop-title">
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[520px] rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="Online Store" title={<span id="shop-title">Discover Our Herbal Collection</span>} description="Explore botanical products selected to complement your wellness journey." />
        <div className="mt-8">
          <Suspense fallback={<ProductGridSkeleton count={3} dark />}>
            <FeaturedProductsList />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
