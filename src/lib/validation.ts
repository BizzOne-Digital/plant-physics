import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number")
  .max(25, "Please enter a valid phone number")
  .regex(/^[+()\-.\s\d]+$/, "Please enter a valid phone number");
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(160);
const name = z.string().trim().min(2, "Please enter your full name").max(100);
const consent = z.literal(true, { error: "Please accept the privacy notice to continue" });

export const appointmentSchema = z.object({
  selectedService: z.string({ error: "Please select a therapy" }).regex(/^[a-z0-9-]{2,60}$/, "Please select a therapy"),
  selectedPackage: z.string({ error: "Please select a package" }).regex(/^[a-z0-9-]{2,60}$/, "Please select a package"),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date"),
  preferredTime: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a preferred time"),
  customerName: name,
  email,
  phone,
  schedulingNotes: z.string().trim().max(500, "Please keep notes under 500 characters").optional().default(""),
  consent,
  website: z.string().max(0).optional(), // honeypot
});
export type AppointmentInput = z.input<typeof appointmentSchema>;

export const contactSchema = z.object({
  name,
  email,
  phone: phone.optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Please enter a subject").max(140),
  message: z.string().trim().min(10, "Please write a short message (10+ characters)").max(3000),
  consent,
  website: z.string().max(0).optional(),
});
export type ContactInput = z.input<typeof contactSchema>;

export const newsletterSchema = z.object({
  email,
  consent,
  website: z.string().max(0).optional(),
});
export type NewsletterInput = z.input<typeof newsletterSchema>;

export const checkoutSchema = z.object({
  customer: z.object({ name, email, phone }),
  shipping: z.object({
    line1: z.string().trim().min(3, "Please enter your street address").max(200),
    line2: z.string().trim().max(200).optional().default(""),
    city: z.string().trim().min(2, "Please enter your city").max(100),
    state: z.string().trim().min(2, "Please enter your state").max(100),
    postalCode: z.string().trim().min(3, "Please enter your postal code").max(20),
    country: z.string().trim().length(2, "Please choose a country"),
  }),
  items: z
    .array(z.object({ productId: z.string().regex(/^[a-f\d]{24}$/i), quantity: z.number().int().min(1).max(10) }))
    .min(1, "Your cart is empty")
    .max(30),
  website: z.string().max(0).optional(),
});
export type CheckoutInput = z.input<typeof checkoutSchema>;

/** Returns true when the YYYY-MM-DD date is today-or-later and on an allowed weekday. */
export function isBookableDate(dateStr: string, weekdays: readonly number[]) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  const todayUTC = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  if (date.getTime() < todayUTC) return false;
  return weekdays.includes(date.getUTCDay());
}
