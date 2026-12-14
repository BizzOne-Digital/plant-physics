/**
 * Database seeding (safe to re-run: existing records are never overwritten).
 *
 *   npm run seed                  -> page content, services, packages, launch (coming-soon) products
 *   npm run seed -- --demo        -> also add demo products (development only)
 *   npm run seed -- --prod        -> also upserts approved products from scripts/products.approved.json
 *   npm run seed -- --remove-demo -> deletes all demo products
 */
import { config } from "dotenv";
import { existsSync, readFileSync } from "node:fs";
import mongoose from "mongoose";

config({ path: ".env.local" });
config();

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set (.env.local)");
  await mongoose.connect(uri);
  const args = process.argv.slice(2);
  const { Product } = await import("../src/models/Product");
  const { ServiceItem } = await import("../src/models/ServiceItem");
  const { PackageItem } = await import("../src/models/PackageItem");
  const { SiteSettings } = await import("../src/models/SiteSettings");
  const { defaultContent } = await import("../src/config/content-defaults");
  const { defaultServices, defaultPackages } = await import("../src/config/services");
  const models = await Promise.all([
    import("../src/models/StoredUpload"), import("../src/models/AdminUser"), import("../src/models/AdminSession"), import("../src/models/GalleryItem"),
    import("../src/models/Appointment"), import("../src/models/Order"), import("../src/models/ContactInquiry"), import("../src/models/NewsletterSubscriber"), import("../src/models/WebhookEvent"),
  ]);
  for (const m of [Product, ServiceItem, PackageItem, SiteSettings, ...models.map((x) => Object.values(x)[0] as mongoose.Model<unknown>)]) await m.syncIndexes();
  console.log("Indexes synced.");

  if (args.includes("--remove-demo")) {
    const r = await Product.deleteMany({ isDemo: true });
    console.log(`Removed ${r.deletedCount} demo products.`);
    return mongoose.disconnect();
  }

  await SiteSettings.updateOne({ key: "main" }, { $setOnInsert: { key: "main", content: defaultContent } }, { upsert: true });
  console.log("Page content ready.");

  for (const [i, s] of defaultServices.entries()) {
    await ServiceItem.updateOne({ slug: s.id }, { $setOnInsert: { slug: s.id, title: s.title, short: s.short, description: s.description, highlights: s.highlights, image: s.image, imageAlt: s.imageAlt, order: i, isActive: true } }, { upsert: true });
  }
  console.log(`Services ready (${await ServiceItem.countDocuments()}).`);

  for (const [i, p] of defaultPackages.entries()) {
    await PackageItem.updateOne({ slug: p.id }, { $setOnInsert: { slug: p.id, name: p.name, priceInMinorUnits: p.priceInMinorUnits, features: p.features, style: p.style, highlight: p.highlight, order: i, isActive: true } }, { upsert: true });
  }
  console.log(`Packages ready (${await PackageItem.countDocuments()}).`);

  const { launchProducts } = await import("../src/config/launch-products");
  for (const p of launchProducts) await Product.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
  console.log(`Launch products ready (${launchProducts.length}, coming soon). Add price/images in Admin > Products.`);

  if (args.includes("--demo") && !args.includes("--prod") && process.env.NODE_ENV !== "production") {
    const { demoProducts } = await import("../src/config/demo-products");
    for (const p of demoProducts) await Product.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
    console.log(`Demo products ready (${demoProducts.length}). Delete them in Admin > Products or with --remove-demo.`);
  }

  if (args.includes("--prod")) {
    const file = "scripts/products.approved.json";
    if (!existsSync(file)) throw new Error(`${file} not found. Copy scripts/products.approved.example.json and fill in client-approved data.`);
    const items = JSON.parse(readFileSync(file, "utf8")) as Record<string, unknown>[];
    for (const p of items) {
      if (!Number.isInteger(p.priceInMinorUnits)) throw new Error(`priceInMinorUnits must be an integer for ${p.slug}`);
      await Product.updateOne({ slug: String(p.slug) }, { $set: { ...p, isDemo: false } }, { upsert: true });
      console.log("upserted", p.slug);
    }
  }
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
