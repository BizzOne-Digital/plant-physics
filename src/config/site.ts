/**
 * Central business configuration. Update values here once the client confirms them.
 * Anything marked `null` is intentionally unpublished until confirmed.
 */
export const siteConfig = {
  name: "Plant Physics",
  tagline: "Herbal Health & Wellness Spa",
  description:
    "Explore Plant Physics, a personalized herbal wellness experience offering nutritional, herbal, nerve, and physical wellness services, therapy packages, and botanical products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  manager: { name: "Uscla Desarmes", title: "Manager / Herbal Chemist", photo: null as string | null },
  contact: {
    phoneDisplay: "323-492-9863",
    phoneHref: "tel:+13234929863",
    email: "plantphysics@plantphysics.com",
    whatsappDisplay: "+1 323-492-9863",
    whatsappHref: "https://wa.me/13234929863",
  },
  openingDays: "Monday – Friday",
  openingDaysShort: "Mon – Fri",
  /**
   * Submitted hours ("9 PM – 6 PM") are unclear. Set confirmed values (24h "HH:MM") to publish
   * hours and enable time selection limits in the booking form.
   */
  businessHours: null as null | { open: string; close: string },
  /** Weekdays bookable: 1 = Monday … 5 = Friday */
  bookableWeekdays: [1, 2, 3, 4, 5],
  disclaimer:
    "Information on this website is provided for general wellness and educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services & Prices" },
  { href: "/booking", label: "Book Appointment" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export function businessHoursLabel() {
  const h = siteConfig.businessHours;
  return h ? `${h.open} – ${h.close}` : null;
}
