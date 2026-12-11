// Converts client-supplied images in /client-assets into optimised WebP files under /public/images.
// Run: node scripts/process-images.mjs
// WARNING: public/images now holds the designer asset pack (client-assets/Plant-Physics-Website-Assets.zip).
// Re-running this script OVERWRITES those files with the older client-photo versions.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";

const SRC = "client-assets";
const OUT = "public/images";
const jobs = [
  ["image16.jpeg", "hero/hero-desktop.webp", 2400, 1200, "attention"],
  ["image16.jpeg", "hero/hero-mobile.webp", 1080, 1600, "attention"],
  ["image9.jpeg", "services/nerve-therapy.webp", 1200, 900],
  ["image6.jpeg", "services/physical-therapy.webp", 1200, 900],
  ["image20.jpeg", "services/nutritional-therapy.webp", 1200, 900],
  ["image17.jpeg", "services/herbal-therapy.webp", 1200, 900],
  ["image13.jpeg", "services/physical-detail.webp", 1200, 900],
  ["image19.png", "services/nutrition-bowl.webp", 800, 800],
  ["image8.jpeg", "about/herbal-wellness.webp", 1400, 1100],
  ["image4.jpeg", "about/botanical-ingredients.webp", 1200, 1000],
  ["image15.jpeg", "banners/services-banner.webp", 1920, 800],
  ["image5.jpeg", "banners/products-banner.webp", 1920, 800],
  ["image6.jpeg", "banners/booking-banner.webp", 1920, 800],
  ["image14.jpeg", "banners/contact-banner.webp", 1920, 800],
  ["image17.jpeg", "banners/final-cta.webp", 1920, 900],
  ["image5.jpeg", "products/demo-botanical-oil-set.webp", 1000, 1000],
  ["image14.jpeg", "products/demo-herbal-infusion.webp", 1000, 1000],
  ["image21.jpeg", "products/demo-berry-blend.webp", 1000, 1000],
  ["image22.jpeg", "products/demo-green-blend.webp", 1000, 1000],
  ["image8.jpeg", "products/demo-botanical-jar.webp", 1000, 1000],
  ["image15.jpeg", "products/demo-herbal-tea.webp", 1000, 1000],
  ["image5.jpeg", "products/product-placeholder.webp", 1000, 1000],
];
for (const [src, out, w, h, pos = "centre"] of jobs) {
  const dest = path.join(OUT, out);
  mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(path.join(SRC, src))
    .resize(w, h, { fit: "cover", position: pos, withoutEnlargement: false })
    .webp({ quality: 78 })
    .toFile(dest);
  console.log("ok", out);
}
