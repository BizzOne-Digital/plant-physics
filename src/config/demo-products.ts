/**
 * DEVELOPMENT-ONLY demo products. Clearly labelled and blocked from purchase in production.
 * Replace with client-approved products in scripts/seed.ts before launch.
 */
export const demoProducts = [
  { name: "Demo Botanical Oil Set", slug: "demo-botanical-oil-set", category: "botanical-oils", priceInMinorUnits: 4800, stock: 12, featured: true, images: ["/images/products/demo-botanical-oil-set.webp"] },
  { name: "Demo Herbal Infusion", slug: "demo-herbal-infusion", category: "infusions", priceInMinorUnits: 2400, stock: 30, featured: true, images: ["/images/products/demo-herbal-infusion.webp"] },
  { name: "Demo Berry Wellness Blend", slug: "demo-berry-blend", category: "herbal-blends", priceInMinorUnits: 3200, stock: 0, featured: true, images: ["/images/products/demo-berry-blend.webp"] },
  { name: "Demo Green Wellness Blend", slug: "demo-green-blend", category: "herbal-blends", priceInMinorUnits: 3400, stock: 18, featured: true, images: ["/images/products/demo-green-blend.webp"] },
  { name: "Demo Botanical Jar", slug: "demo-botanical-jar", category: "wellness-essentials", priceInMinorUnits: 5600, stock: 5, featured: false, images: ["/images/products/demo-botanical-jar.webp"] },
  { name: "Demo Herbal Tea Collection", slug: "demo-herbal-tea", category: "infusions", priceInMinorUnits: 2800, stock: 22, featured: false, images: ["/images/products/demo-herbal-tea.webp"] },
].map((p) => ({
  ...p,
  description:
    "This is a development demo product used for testing the store. It is not for sale. Product name, description, ingredients and price will be replaced with client-approved information before launch.",
  ingredients: [] as string[],
  directions: "",
  safetyInformation: "",
  currency: "usd",
  isActive: true,
  isDemo: true,
}));
