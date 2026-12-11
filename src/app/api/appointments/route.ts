import { createHash } from "node:crypto";
import { appointmentSchema, isBookableDate } from "@/lib/validation";
import { clientIp, fail, ok, readJson, validationFail } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { connectDB } from "@/lib/db";
import { env, isDbConfigured } from "@/lib/env";
import { layout, sendMail } from "@/lib/mail";
import { makeReference, formatMoney } from "@/lib/utils";
import { Appointment } from "@/models/Appointment";
import { siteConfig } from "@/config/site";
import { businessHours, getPackages, getServices, getSiteContent } from "@/lib/content";

export async function POST(req: Request) {
  if (!rateLimit(`appt:${clientIp(req)}`, 5, 10 * 60_000)) return fail("Too many requests. Please try again shortly.", 429);
  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return fail("Invalid request.");
  }
  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) return validationFail(parsed.error);
  const d = parsed.data;
  if (d.website) return ok({ bookingReference: "RECEIVED" }); // honeypot: silently accept
  if (!isBookableDate(d.preferredDate, siteConfig.bookableWeekdays))
    return fail("Please choose a future weekday (Monday to Friday).", 422, { preferredDate: ["Please choose a future weekday"] });
  const [services, packages, content] = await Promise.all([getServices(), getPackages(), getSiteContent()]);
  const pkg = packages.find((p) => p.id === d.selectedPackage);
  if (!pkg) return fail("Please select a package.", 422, { selectedPackage: ["Please select a package"] });
  if (d.selectedService !== "package" && !services.some((s) => s.id === d.selectedService))
    return fail("Please select a therapy.", 422, { selectedService: ["Please select a therapy"] });
  const timezone = content.business.timezone || env.timezone;
  const hours = businessHours(content);
  if (hours && (d.preferredTime < hours.open || d.preferredTime > hours.close))
    return fail("Please choose a time within business hours.", 422, { preferredTime: ["Outside business hours"] });
  if (!isDbConfigured()) return fail("Online booking is temporarily unavailable. Please call or email us.", 503);

  const fingerprint = createHash("sha256").update([d.email, d.preferredDate, d.preferredTime, d.selectedService, d.selectedPackage].join("|")).digest("hex");
  try {
    await connectDB();
    const dup = await Appointment.findOne({ fingerprint, createdAt: { $gt: new Date(Date.now() - 24 * 3600_000) } }, "bookingReference").lean();
    if (dup) return ok({ bookingReference: dup.bookingReference }, "This appointment request was already received.");

    const appt = await Appointment.create({
      bookingReference: makeReference("PP"),
      customerName: d.customerName,
      email: d.email,
      phone: d.phone,
      selectedService: d.selectedService,
      selectedPackage: pkg.id,
      packagePrice: pkg.priceInMinorUnits,
      preferredDate: d.preferredDate,
      preferredTime: d.preferredTime,
      timezone,
      schedulingNotes: d.schedulingNotes,
      status: "pending",
      fingerprint,
    });

    const serviceLabel = services.find((s) => s.id === d.selectedService)?.title ?? "Package-based appointment";
    const rows: [string, string][] = [
      ["Reference", appt.bookingReference],
      ["Therapy", serviceLabel],
      ["Package", `${pkg.name} — ${formatMoney(pkg.priceInMinorUnits)}`],
      ["Preferred date", d.preferredDate],
      ["Preferred time", `${d.preferredTime}${timezone ? ` (${timezone})` : ""}`],
    ];
    await Promise.all([
      sendMail({
        to: env.businessEmail,
        replyTo: d.email,
        subject: `New appointment request ${appt.bookingReference}`,
        html: layout("New appointment request", [...rows, ["Name", d.customerName], ["Email", d.email], ["Phone", d.phone], ["Notes", d.schedulingNotes || "—"]]),
      }),
      sendMail({
        to: d.email,
        subject: `We received your appointment request — ${siteConfig.name}`,
        html: layout("Appointment request received", rows, `Hello ${d.customerName}, thank you for choosing ${siteConfig.name}. Your appointment request has been received. Our team will contact you to confirm your preferred appointment date and time. This is not yet a confirmed booking.`),
      }),
    ]);
    return ok({ bookingReference: appt.bookingReference }, "Appointment request received.", 201);
  } catch (e) {
    console.error("[appointments]", (e as Error).message);
    return fail("We couldn't submit your request right now. Please try again or contact us directly.", 500);
  }
}
