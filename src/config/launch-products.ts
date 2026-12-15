/**
 * Launch products announced by the client (Dec 12 update). NOT a final list:
 * packaging, images, pricing and descriptions are still pending from the client.
 * Seeded as "coming soon": price hidden and checkout blocked until an admin
 * adds a price and turns "Coming soon" off.
 * Copy is deliberately neutral: no medical or treatment claims.
 */
export const launchProducts = [
  {
    name: "Org Sight",
    slug: "org-sight",
    category: "eye-care",
    description: "Org Sight is part of the upcoming Plant Physics herbal range. Full product details, ingredients and directions will be shared at launch.",
  },
  {
    name: "Clean Nasal",
    slug: "clean-nasal",
    category: "nasal-care",
    description: "Clean Nasal is part of the upcoming Plant Physics herbal range. Full product details, ingredients and directions will be shared at launch.",
  },
  {
    name: "Green Love Soap",
    slug: "green-love-soap",
    category: "hair-body-care",
    description: "Green Love Soap is part of the upcoming Plant Physics herbal range. Full product details, ingredients and directions will be shared at launch.",
  },
].map((p) => ({
  ...p,
  priceInMinorUnits: 0,
  currency: "usd",
  stock: 0,
  images: [] as string[],
  ingredients: [] as string[],
  directions: "",
  safetyInformation: "",
  featured: true,
  isActive: true,
  isDemo: false,
  comingSoon: true,
}));
