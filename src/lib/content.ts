import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "./db";
import { isDbConfigured } from "./env";
import { resolveImage } from "./images";
import { SiteSettings } from "@/models/SiteSettings";
import { ServiceItem } from "@/models/ServiceItem";
import { PackageItem } from "@/models/PackageItem";
import { GalleryItem } from "@/models/GalleryItem";
import { defaultContent, mergeContent, type SiteContent } from "@/config/content-defaults";
import { defaultPackages, defaultServices, type Service, type WellnessPackage } from "@/config/services";

export const TAGS = { content: "content", services: "services", packages: "packages", gallery: "gallery" } as const;

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!isDbConfigured()) return fallback;
  try {
    await connectDB();
    return await fn();
  } catch (e) {
    console.error("[content] read failed:", (e as Error).message);
    return fallback;
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.content);
  return safe(async () => {
    const doc = await SiteSettings.findOne({ key: "main" }, "content").lean();
    return mergeContent(doc?.content as never);
  }, defaultContent);
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.services);
  return safe(async () => {
    const docs = await ServiceItem.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean();
    if (!docs.length) return defaultServices;
    return docs.map((d) => ({
      id: d.slug,
      title: d.title,
      short: d.short,
      description: d.description,
      highlights: d.highlights,
      image: resolveImage(d.image),
      imageAlt: d.imageAlt,
    }));
  }, defaultServices);
}

export async function getPackages(): Promise<WellnessPackage[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.packages);
  return safe(async () => {
    const docs = await PackageItem.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean();
    if (!docs.length) return defaultPackages;
    return docs.map((d) => ({ id: d.slug, name: d.name, priceInMinorUnits: d.priceInMinorUnits, features: d.features, style: d.style as WellnessPackage["style"], highlight: d.highlight }));
  }, defaultPackages);
}

export interface PublicGalleryItem { id: string; title: string; caption: string; image: string; alt: string }

export async function getGallery(): Promise<PublicGalleryItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.gallery);
  return safe(async () => {
    const docs = await GalleryItem.find({ isActive: true }, "title caption image alt").sort({ order: 1, createdAt: -1 }).limit(60).lean();
    return docs.map((d) => ({ id: String(d._id), title: d.title, caption: d.caption, image: resolveImage(d.image), alt: d.alt }));
  }, []);
}

export function businessHours(c: SiteContent) {
  const { hoursOpen, hoursClose } = c.business;
  return hoursOpen && hoursClose ? { open: hoursOpen, close: hoursClose } : null;
}
