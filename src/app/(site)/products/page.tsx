import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ProductFilters } from "@/components/products/ProductFilters";
import { getActiveCategories } from "@/lib/products";
import { ProductResults } from "@/components/products/ProductResults";
import { ProductGridSkeleton } from "@/components/products/ProductSkeleton";

export const metadata: Metadata = {
  title: "Herbal Products",
  description: "Shop the Plant Physics herbal collection — botanical products selected to complement your wellness journey.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <>
      <PageHero
        image="/images/banners/products-banner.webp"
        eyebrow="Online Store"
        title={<>The Herbal <span className="font-serif italic text-gold">Collection</span></>}
        description="Explore botanical products selected to complement your wellness journey."
        crumbs={[{ name: "Products", path: "/products" }]}
      />
      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-x">
          <Suspense fallback={<div className="skeleton h-40" />}>
            <FiltersLoader />
          </Suspense>
          <div className="mt-10">
            <Suspense fallback={<ProductGridSkeleton />}>
              <ProductResults searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

async function FiltersLoader() {
  return <ProductFilters categories={await getActiveCategories()} />;
}
