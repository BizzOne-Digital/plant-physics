"use client";
import { useRouter } from "next/navigation";
import { ShoppingCart, Zap } from "lucide-react";
import { useCart } from "@/store/cart";
import { toast } from "@/store/toast";
import type { PublicProduct } from "@/types";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function toCartItem(p: PublicProduct) {
  return { productId: p.id, slug: p.slug, name: p.name, image: p.images[0], priceInMinorUnits: p.priceInMinorUnits, currency: p.currency, stock: p.stock, isDemo: p.isDemo };
}

export function AddToCartButton({ product, quantity = 1, buyNow = false, className, compact = false }: { product: PublicProduct; quantity?: number; buyNow?: boolean; className?: string; compact?: boolean }) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const router = useRouter();
  const soldOut = product.stock <= 0 || product.comingSoon;
  const invalidId = product.id.startsWith("demo-"); // preview data without a database

  const onClick = () => {
    if (invalidId) return toast.info("This is a preview product. Connect the database and run the seed script to enable the cart.");
    add(toCartItem(product), quantity);
    if (buyNow) return router.push("/checkout");
    toast.success(`${product.name} added to your cart.`);
    open();
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={soldOut}
      className={cn(buttonClass(buyNow ? "dark" : "red", compact ? "sm" : "md"), className)}
      aria-label={soldOut ? `${product.name} is out of stock` : `${buyNow ? "Buy now" : "Add to cart"}: ${product.name}`}
    >
      {buyNow ? <Zap className="size-4" aria-hidden /> : <ShoppingCart className="size-4" aria-hidden />}
      {product.comingSoon ? "Coming Soon" : soldOut ? "Out of Stock" : buyNow ? "Buy Now" : "Add to Cart"}
    </button>
  );
}
