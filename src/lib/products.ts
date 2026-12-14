import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "./db";
import { env, isDbConfigured } from "./env";
import { escapeRegex } from "./utils";
import { resolveImage } from "./images";
import { Product } from "@/models/Product";
import { demoProducts } from "@/config/demo-products";
import { storeConfig } from "@/config/store";
import type { ProductPage, ProductQuery, PublicProduct } from "@/types";

export const PRODUCT_TAG = "products";
const PROJECTION = "name slug description category priceInMinorUnits currency images ingredients directions safetyInformation stock featured isDemo comingSoon";

type Raw = Record<string, unknown> & { _id?: unknown };
function toPublic(p: Raw, i = 0): PublicProduct {
  return {
    id: p._id ? String(p._id) : `demo-${i}`,
    name: String(p.name),
    slug: String(p.slug),
    description: String(p.description ?? ""),
    category: String(p.category),
    priceInMinorUnits: Number(p.priceInMinorUnits),
    currency: String(p.currency ?? "usd"),
    images: productImages(p),
    ingredients: (p.ingredients as string[]) ?? [],
    directions: String(p.directions ?? ""),
    safetyInformation: String(p.safetyInformation ?? ""),
    stock: Number(p.stock ?? 0),
    featured: Boolean(p.featured),
    isDemo: Boolean(p.isDemo),
    comingSoon: Boolean(p.comingSoon),
  };
}

export const COMING_SOON_IMAGE = "/images/products/coming-soon.webp";

function productImages(p: Raw) {
  const imgs = ((p.images as string[]) ?? []).filter(Boolean).map((u) => resolveImage(u));
  if (imgs.length) return imgs;
  return p.comingSoon ? [COMING_SOON_IMAGE] : [];
}

/** Production never shows demo products. */
const demoFilter = () => (env.isProduction ? { isDemo: { $ne: true } } : {});

/**
 * Loads every active public product. Catalog is small, so filtering/sorting is done in memory
 * from this single cached read. Revalidated hourly or via revalidateTag("products").
 */
async function getCatalog(): Promise<PublicProduct[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCT_TAG);
  if (!isDbConfigured()) {
    // Local preview without a database: show labelled demo products in development only.
    return env.isProduction ? [] : demoProducts.map((p, i) => toPublic(p as unknown as Raw, i));
  }
  try {
    await connectDB();
    const docs = await Product.find({ isActive: true, ...demoFilter() }, PROJECTION).sort({ featured: -1, createdAt: -1 }).limit(500).lean();
    return docs.map((d) => toPublic(d as unknown as Raw));
  } catch (e) {
    console.error("[products] catalog read failed:", (e as Error).message);
    return [];
  }
}

export async function getFeaturedProducts(limit = 8) {
  const all = await getCatalog();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getProductBySlug(slug: string) {
  const all = await getCatalog();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(product: PublicProduct, limit = 4) {
  const all = await getCatalog();
  return all.filter((p) => p.slug !== product.slug && p.category === product.category).concat(all.filter((p) => p.category !== product.category && p.slug !== product.slug)).slice(0, limit);
}

/** Categories that currently have at least one visible product (for the filter bar). */
export async function getActiveCategories() {
  const used = new Set((await getCatalog()).map((p) => p.category));
  return storeConfig.categories.filter((c) => used.has(c.id));
}

export async function getAllProductSlugs() {
  return (await getCatalog()).map((p) => p.slug);
}

export async function queryProducts(query: ProductQuery): Promise<ProductPage> {
  let items = await getCatalog();
  if (query.q) {
    const rx = new RegExp(escapeRegex(query.q.trim()), "i");
    items = items.filter((p) => rx.test(p.name) || rx.test(p.description));
  }
  if (query.category) items = items.filter((p) => p.category === query.category);
  if (query.min != null || query.max != null) items = items.filter((p) => !p.comingSoon);
  if (query.min != null) items = items.filter((p) => p.priceInMinorUnits >= query.min! * 100);
  if (query.max != null) items = items.filter((p) => p.priceInMinorUnits <= query.max! * 100);
  const sorters: Record<string, (a: PublicProduct, b: PublicProduct) => number> = {
    "price-asc": (a, b) => a.priceInMinorUnits - b.priceInMinorUnits,
    "price-desc": (a, b) => b.priceInMinorUnits - a.priceInMinorUnits,
    "name-asc": (a, b) => a.name.localeCompare(b.name),
    "name-desc": (a, b) => b.name.localeCompare(a.name),
  };
  if (query.sort && sorters[query.sort]) {
    const sorter = sorters[query.sort];
    // Coming-soon items have no real price: keep them after priced items.
    items = [...items].sort((a, b) => Number(a.comingSoon) - Number(b.comingSoon) || sorter(a, b));
  }
  const pageSize = storeConfig.pageSize;
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, query.page ?? 1), pageCount);
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageCount };
}

export function parseProductQuery(sp: Record<string, string | string[] | undefined>): ProductQuery {
  const s = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const num = (k: string) => {
    const v = Number(s(k));
    return s(k) && Number.isFinite(v) && v >= 0 ? v : undefined;
  };
  const sort = s("sort");
  return {
    q: s("q")?.slice(0, 80),
    category: storeConfig.categories.some((c) => c.id === s("category")) ? s("category") : undefined,
    min: num("min"),
    max: num("max"),
    sort: (["featured", "price-asc", "price-desc", "name-asc", "name-desc"].includes(sort ?? "") ? sort : "featured") as ProductQuery["sort"],
    page: num("page") ? Math.floor(num("page")!) : 1,
  };
}
