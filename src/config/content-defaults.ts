import { z } from "zod";

const img = z.string().trim().max(500);
const line = (max = 200) => z.string().trim().max(max);

export const siteContentSchema = z.object({
  hero: z.object({
    eyebrow: line(60),
    title: line(60).min(1, "Title is required"),
    subtitle: line(120),
    subtitleAccent: line(60),
    description: line(400),
    image: img.min(1, "Hero image is required"),
    mobileImage: img,
    imageAlt: line(),
  }),
  about: z.object({
    eyebrow: line(60),
    title: line(80).min(1),
    titleAccent: line(80),
    body1: line(1200),
    body2: line(1200),
    image: img.min(1),
    imageAlt: line(),
    secondaryImage: img,
    secondaryImageAlt: line(),
  }),
  expert: z.object({
    name: line(80).min(1),
    title: line(80),
    bio: line(600),
    quote: line(300),
    photo: img,
  }),
  cta: z.object({
    title: line(100).min(1),
    text: line(300),
    image: img.min(1),
  }),
  business: z.object({
    openingDays: line(60),
    hoursOpen: z.string().regex(/^(\d{2}:\d{2})?$/, "Use HH:MM (24h)"),
    hoursClose: z.string().regex(/^(\d{2}:\d{2})?$/, "Use HH:MM (24h)"),
    timezone: line(60),
  }),
});
export type SiteContent = z.infer<typeof siteContentSchema>;

export const defaultContent: SiteContent = {
  hero: {
    eyebrow: "Nature. Science. Wellness.",
    title: "Plant Physics.",
    subtitle: "A no-excuse health guidance",
    subtitleAccent: "made simple.",
    description: "Discover a personalized approach to wellness through herbal care, nutrition, physical wellness, and holistic support.",
    image: "/images/hero/hero-desktop.webp",
    mobileImage: "/images/hero/hero-mobile.webp",
    imageAlt: "Herbal tea being poured into a glass cup beside fresh mint, dried herbs and a red hibiscus flower",
  },
  about: {
    eyebrow: "Our Philosophy",
    title: "Inspired by Nature.",
    titleAccent: "Guided by Knowledge.",
    body1:
      "Plant Physics is dedicated to providing an affordable, humane, and personalized approach to wellness. Our philosophy brings together herbal traditions, nutritional guidance, movement, and whole-body wellbeing to support individuals on their wellness journey.",
    body2: "Our mission is to create a welcoming wellness experience rooted in sincerity, thoughtful care, and a commitment to responsible health guidance.",
    image: "/images/about/herbal-wellness.webp",
    imageAlt: "Glass jars of dried herbs and flowers on a wooden shelf",
    secondaryImage: "/images/about/botanical-ingredients.webp",
    secondaryImageAlt: "Botanical extracts, test tubes and a microscope in a bright laboratory",
  },
  expert: {
    name: "Uscla Desarmes",
    title: "Manager / Herbal Chemist",
    bio: "Dedicated to making personalized herbal wellness guidance more approachable and accessible.",
    quote: "Guiding your wellness journey with nature, care, and experience.",
    photo: "/images/team/uscla-desarmes.webp",
  },
  cta: {
    title: "Your Wellness Journey Begins Here.",
    text: "Take the first step toward a personalized wellness experience with Plant Physics.",
    image: "/images/banners/final-cta.webp",
  },
  business: { openingDays: "Monday – Friday", hoursOpen: "", hoursClose: "", timezone: "" },
};

/** Deep-merge stored content over defaults so newly added fields always have a value. */
export function mergeContent(stored: Partial<Record<keyof SiteContent, object>> | null | undefined): SiteContent {
  const out = structuredClone(defaultContent) as Record<string, Record<string, unknown>>;
  for (const [section, values] of Object.entries(stored ?? {})) {
    if (out[section] && values && typeof values === "object") Object.assign(out[section], values);
  }
  return out as unknown as SiteContent;
}
