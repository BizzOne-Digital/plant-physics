import { z } from "zod";

const slug = z.string().trim().toLowerCase().min(2, "Slug is required").max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");
const imageUrl = z.string().trim().max(500);
const lines = z.array(z.string().trim().min(1).max(300)).max(30);

export const productSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(160),
  slug,
  category: z.string().trim().min(1, "Choose a category"),
  price: z.coerce.number({ error: "Enter a price" }).min(0, "Price can't be negative").max(100000),
  stock: z.coerce.number({ error: "Enter stock" }).int("Whole numbers only").min(0).max(100000),
  description: z.string().trim().max(5000).default(""),
  ingredients: lines.default([]),
  directions: z.string().trim().max(3000).default(""),
  safetyInformation: z.string().trim().max(3000).default(""),
  images: z.array(imageUrl.min(1)).max(6).default([]),
  featured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  comingSoon: z.boolean().default(false),
});
export type ProductFormValues = z.input<typeof productSchema>;

export const serviceSchema = z.object({
  slug,
  title: z.string().trim().min(2, "Title is required").max(80),
  short: z.string().trim().min(5, "Short summary is required").max(200),
  description: z.string().trim().min(10, "Description is required").max(2000),
  highlights: lines.max(8).default([]),
  image: imageUrl.min(1, "Upload an image"),
  imageAlt: z.string().trim().min(3, "Describe the image").max(200),
  order: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
});
export type ServiceFormValues = z.input<typeof serviceSchema>;

export const packageSchema = z.object({
  slug,
  name: z.string().trim().min(2, "Name is required").max(60),
  price: z.coerce.number({ error: "Enter a price" }).min(0).max(100000),
  features: lines.max(12).default([]),
  style: z.enum(["silver", "gold", "platinum"]),
  highlight: z.boolean().default(false),
  order: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
});
export type PackageFormValues = z.input<typeof packageSchema>;

export const gallerySchema = z.object({
  title: z.string().trim().max(120).default(""),
  caption: z.string().trim().max(300).default(""),
  image: imageUrl.min(1, "Upload an image"),
  alt: z.string().trim().min(3, "Describe the image for accessibility").max(200),
  order: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
});
export type GalleryFormValues = z.input<typeof gallerySchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password").max(200),
});

export const appointmentStatuses = ["pending", "confirmed", "cancelled", "completed"] as const;
export const orderStatuses = ["pending", "processing", "fulfilled", "cancelled"] as const;

/** Newline-separated textarea <-> string[] */
export const toLines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);
