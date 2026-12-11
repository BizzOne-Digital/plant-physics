"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { storeConfig } from "@/config/store";

/** Only non-sensitive display data is persisted. Prices are re-validated on the server at checkout. */
export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image?: string;
  priceInMinorUnits: number;
  currency: string;
  quantity: number;
  stock: number;
  isDemo: boolean;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const clampQty = (q: number, stock: number) => Math.max(1, Math.min(q, stock, storeConfig.maxQuantityPerItem));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.productId === item.productId);
          const items = existing
            ? s.items.map((i) => (i.productId === item.productId ? { ...i, ...item, quantity: clampQty(i.quantity + qty, item.stock) } : i))
            : [...s.items, { ...item, quantity: clampQty(qty, item.stock) }];
          return { items };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.productId !== id) })),
      setQty: (id, qty) => set((s) => ({ items: s.items.map((i) => (i.productId === id ? { ...i, quantity: clampQty(qty, i.stock) } : i)) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "pp-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      skipHydration: true,
    },
  ),
);

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]) => items.reduce((n, i) => n + i.priceInMinorUnits * i.quantity, 0);
