import { ProductGridSkeleton } from "@/components/products/ProductSkeleton";

export default function Loading() {
  return (
    <div className="container-x py-20">
      <ProductGridSkeleton />
    </div>
  );
}
