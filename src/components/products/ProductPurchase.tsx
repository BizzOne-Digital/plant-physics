"use client";
import { useState } from "react";
import type { PublicProduct } from "@/types";
import { QuantitySelector } from "@/components/cart/QuantitySelector";
import { AddToCartButton } from "./AddToCartButton";
import { storeConfig } from "@/config/store";

export function ProductPurchase({ product }: { product: PublicProduct }) {
  const [qty, setQty] = useState(1);
  const max = Math.max(1, Math.min(product.stock, storeConfig.maxQuantityPerItem));
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
      {product.stock > 0 && <QuantitySelector value={qty} max={max} onChange={(q) => setQty(Math.min(Math.max(1, q), max))} label={product.name} />}
      <AddToCartButton product={product} quantity={qty} className="h-12 flex-1" />
      <AddToCartButton product={product} quantity={qty} buyNow className="h-12 flex-1" />
    </div>
  );
}
