import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ComingSoon } from "@/components/products/ComingSoon";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { ButtonLink } from "@/components/ui/Button";

export async function FeaturedProductsList() {
  const products = await getFeaturedProducts(8);
  if (!products.length) return <ComingSoon dark />;
  return (
    <>
      <ProductCarousel>
        {products.map((p) => (
          <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc(25%-18px)]">
            <ProductCard product={p} dark />
          </div>
        ))}
      </ProductCarousel>
      <div className="mt-12 text-center">
        <ButtonLink href="/products" variant="gold" size="lg">
          Shop All Products <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
        </ButtonLink>
      </div>
    </>
  );
}
