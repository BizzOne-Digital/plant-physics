export type ServiceId = string;

export interface Service {
  id: ServiceId;
  title: string;
  short: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const services: Service[] = [
  {
    id: "nerve-therapy",
    title: "Nerve Therapy",
    short: "Calming, attentive sessions focused on comfort and relaxation of the body.",
    description:
      "Our nerve-focused wellness sessions are designed around comfort, relaxation, and attentive care. Each session begins with a conversation about how you are feeling so the experience can be shaped around your personal wellness goals.",
    highlights: ["Personal wellness conversation", "Relaxation-focused approach", "Guidance tailored to you"],
    image: "/images/services/nerve-therapy.webp",
    imageAlt: "Illustration of the human nervous system with a highlighted nerve cell",
  },
  {
    id: "physical-therapy",
    title: "Physical Therapy",
    short: "Gentle, guided movement sessions that support mobility and comfort.",
    description:
      "Our physical wellness sessions focus on gentle, guided movement and body care that support everyday mobility and comfort. Sessions are paced to your needs and comfort level.",
    highlights: ["Gentle assisted movement", "Focus on selected areas", "Comfort-first pacing"],
    image: "/images/services/physical-therapy.webp",
    imageAlt: "Therapist gently supporting a client's knee during a mobility session",
  },
  {
    id: "nutritional-therapy",
    title: "Nutritional Therapy",
    short: "Practical guidance on balanced, whole-food nutrition for everyday wellbeing.",
    description:
      "Nutrition is a foundation of everyday wellbeing. Our nutritional guidance sessions explore balanced, whole-food eating habits and practical ideas you can bring into your daily routine.",
    highlights: ["Whole-food focus", "Practical daily habits", "Personalized suggestions"],
    image: "/images/services/nutritional-therapy.webp",
    imageAlt: "Fresh vegetables, fruit, salmon, nuts and grains arranged on a wooden board",
  },
  {
    id: "herbal-therapy",
    title: "Herbal Therapy",
    short: "A botanical experience rooted in herbal traditions and natural ingredients.",
    description:
      "Our herbal wellness experience draws on botanical traditions, herbal infusions, and natural ingredients. We take time to understand your preferences and introduce herbal options thoughtfully and responsibly.",
    highlights: ["Rooted in herbal traditions", "Botanical infusions", "Thoughtful, responsible guidance"],
    image: "/images/services/herbal-therapy.webp",
    imageAlt: "Herbal teas, dried botanicals, hibiscus and ginger on a wooden table",
  },
];

export type PackageId = string;
export type PackageStyle = "silver" | "gold" | "platinum";

export interface WellnessPackage {
  id: PackageId;
  name: string;
  priceInMinorUnits: number;
  features: string[];
  style: PackageStyle;
  highlight: boolean;
}

export const packages: WellnessPackage[] = [
  {
    id: "silver",
    name: "Silver",
    priceInMinorUnits: 15000,
    style: "silver",
    highlight: false,
    features: ["Basic wellness session", "Focused attention on a selected area", "Personalized wellness guidance"],
  },
  {
    id: "gold",
    name: "Gold",
    priceInMinorUnits: 30000,
    style: "gold",
    highlight: true,
    features: ["Full-body wellness session", "Comprehensive wellness support", "Personalized approach"],
  },
  {
    id: "platinum",
    name: "Platinum",
    priceInMinorUnits: 45000,
    style: "platinum",
    highlight: false,
    features: ["Full-body wellness session", "Nutritional therapy", "Physical therapy", "Comprehensive wellness experience"],
  },
];

/** Default content: used to seed the database and as a fallback when it is empty/unavailable. */
export const defaultServices = services;
export const defaultPackages = packages;
