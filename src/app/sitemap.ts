import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProductSlugs } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const pages = ["", "/services", "/booking", "/products", "/contact", "/privacy", "/terms", "/shipping-returns"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const slugs = process.env.NODE_ENV === "production" ? await getAllProductSlugs() : [];
  return [...pages, ...slugs.map((s) => ({ url: `${base}/products/${s}`, changeFrequency: "weekly" as const, priority: 0.6 }))];
}
