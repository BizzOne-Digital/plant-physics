export const storeConfig = {
  currency: (process.env.STORE_CURRENCY ?? process.env.NEXT_PUBLIC_STORE_CURRENCY ?? "usd").toLowerCase(),
  categories: [
    { id: "eye-care", label: "Eye Care" },
    { id: "nasal-care", label: "Nasal Care" },
    { id: "hair-body-care", label: "Hair & Body Care" },
    { id: "herbal-blends", label: "Herbal Blends" },
    { id: "botanical-oils", label: "Botanical Oils" },
    { id: "infusions", label: "Teas & Infusions" },
    { id: "wellness-essentials", label: "Wellness Essentials" },
  ],
  pageSize: 9,
  /** Shipping in minor units. null = not configured; checkout stays disabled in production until set. */
  flatShippingInMinorUnits: process.env.SHIPPING_FLAT_RATE_MINOR ? Number(process.env.SHIPPING_FLAT_RATE_MINOR) : null,
  /** ISO country codes Stripe may collect shipping for. Confirm with client. */
  shippingCountries: (process.env.SHIPPING_COUNTRIES ?? "US").split(",").map((c) => c.trim().toUpperCase()),
  maxQuantityPerItem: 10,
} as const;

export function categoryLabel(id: string) {
  return storeConfig.categories.find((c) => c.id === id)?.label ?? id;
}
