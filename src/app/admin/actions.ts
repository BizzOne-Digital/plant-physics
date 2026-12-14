"use server";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { createSession, destroySession } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { rateLimit } from "@/lib/rate-limit";
import { adminAction } from "@/lib/admin-action";
import { releaseUploads } from "@/lib/uploads";
import { PRODUCT_TAG } from "@/lib/products";
import { TAGS } from "@/lib/content";
import type { ActionResult } from "@/lib/action-result";
import { appointmentStatuses, gallerySchema, loginSchema, orderStatuses, packageSchema, productSchema, serviceSchema } from "@/lib/admin-schemas";
import { siteContentSchema } from "@/config/content-defaults";
import { storeConfig } from "@/config/store";
import { AdminUser } from "@/models/AdminUser";
import { Product } from "@/models/Product";
import { ServiceItem } from "@/models/ServiceItem";
import { PackageItem } from "@/models/PackageItem";
import { GalleryItem } from "@/models/GalleryItem";
import { SiteSettings } from "@/models/SiteSettings";
import { Appointment } from "@/models/Appointment";
import { Order } from "@/models/Order";
import { ContactInquiry } from "@/models/ContactInquiry";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { headers } from "next/headers";

const idSchema = z.string().refine((v) => isValidObjectId(v), "Invalid id");
const withId = <T extends z.ZodObject>(s: T) => z.object({ id: idSchema.optional(), values: s });
const notFound = { ok: false as const, error: "This item no longer exists." };

/* ---------------- Auth ---------------- */

export async function loginAction(input: unknown): Promise<ActionResult> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`admin-login:${ip}`, 8, 15 * 60_000)) return { ok: false, error: "Too many attempts. Please wait 15 minutes." };
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Enter your email and password." };
  try {
    await connectDB();
    const user = await AdminUser.findOne({ email: parsed.data.email });
    // Same message for unknown email and wrong password.
    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) return { ok: false, error: "Incorrect email or password." };
    user.lastLoginAt = new Date();
    await user.save();
    await createSession(String(user._id));
  } catch (e) {
    console.error("[admin login]", (e as Error).message);
    return { ok: false, error: "Sign-in is unavailable right now. Please try again." };
  }
  return { ok: true };
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------------- Products ---------------- */

export async function saveProduct(input: unknown) {
  return adminAction(withId(productSchema), input, async ({ id, values }): Promise<ActionResult> => {
    if (!storeConfig.categories.some((c) => c.id === values.category)) return { ok: false, error: "Choose a valid category.", fieldErrors: { category: ["Choose a valid category"] } };
    if (!values.comingSoon && values.price <= 0) return { ok: false, error: "Set a price, or keep the product marked as Coming soon.", fieldErrors: { price: ["Price is required unless Coming soon is on"] } };
    const doc = {
      ...values,
      priceInMinorUnits: Math.round(values.price * 100),
      currency: storeConfig.currency,
      isDemo: false,
    };
    if (id) {
      const prev = await Product.findById(id, "images").lean();
      if (!prev) return notFound;
      await Product.updateOne({ _id: id }, { $set: doc });
      await releaseUploads(prev.images, values.images);
    } else {
      await Product.create(doc);
    }
    updateTag(PRODUCT_TAG);
    return { ok: true, message: id ? "Product updated." : "Product created." };
  });
}

export async function deleteProduct(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const prev = await Product.findByIdAndDelete(id).lean();
    if (!prev) return notFound;
    await releaseUploads(prev.images, []);
    updateTag(PRODUCT_TAG);
    return { ok: true, message: "Product deleted." };
  });
}

/* ---------------- Services ---------------- */

export async function saveService(input: unknown) {
  return adminAction(withId(serviceSchema), input, async ({ id, values }) => {
    if (id) {
      const prev = await ServiceItem.findById(id, "image").lean();
      if (!prev) return notFound;
      await ServiceItem.updateOne({ _id: id }, { $set: values });
      await releaseUploads([prev.image], [values.image]);
    } else await ServiceItem.create(values);
    updateTag(TAGS.services);
    return { ok: true, message: id ? "Service updated." : "Service created." };
  });
}

export async function deleteService(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const prev = await ServiceItem.findByIdAndDelete(id).lean();
    if (!prev) return notFound;
    await releaseUploads([prev.image], []);
    updateTag(TAGS.services);
    return { ok: true, message: "Service deleted." };
  });
}

/* ---------------- Packages ---------------- */

export async function savePackage(input: unknown) {
  return adminAction(withId(packageSchema), input, async ({ id, values }) => {
    const { price, ...rest } = values;
    const doc = { ...rest, priceInMinorUnits: Math.round(price * 100) };
    if (id) {
      const r = await PackageItem.updateOne({ _id: id }, { $set: doc });
      if (!r.matchedCount) return notFound;
    } else await PackageItem.create(doc);
    updateTag(TAGS.packages);
    return { ok: true, message: id ? "Package updated." : "Package created." };
  });
}

export async function deletePackage(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const r = await PackageItem.deleteOne({ _id: id });
    if (!r.deletedCount) return notFound;
    updateTag(TAGS.packages);
    return { ok: true, message: "Package deleted." };
  });
}

/* ---------------- Gallery ---------------- */

export async function saveGalleryItem(input: unknown) {
  return adminAction(withId(gallerySchema), input, async ({ id, values }) => {
    if (id) {
      const prev = await GalleryItem.findById(id, "image").lean();
      if (!prev) return notFound;
      await GalleryItem.updateOne({ _id: id }, { $set: values });
      await releaseUploads([prev.image], [values.image]);
    } else await GalleryItem.create(values);
    updateTag(TAGS.gallery);
    return { ok: true, message: id ? "Image updated." : "Image added to gallery." };
  });
}

export async function deleteGalleryItem(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const prev = await GalleryItem.findByIdAndDelete(id).lean();
    if (!prev) return notFound;
    await releaseUploads([prev.image], []);
    updateTag(TAGS.gallery);
    return { ok: true, message: "Image deleted." };
  });
}

/* ---------------- Page content ---------------- */

const contentImages = (c: Record<string, Record<string, unknown>> | undefined) =>
  [c?.hero?.image, c?.hero?.mobileImage, c?.about?.image, c?.about?.secondaryImage, c?.expert?.photo, c?.cta?.image] as (string | undefined)[];

export async function saveSiteContent(input: unknown) {
  return adminAction(siteContentSchema, input, async (values): Promise<ActionResult> => {
    if (Boolean(values.business.hoursOpen) !== Boolean(values.business.hoursClose))
      return { ok: false, error: "Enter both opening and closing time, or leave both empty.", fieldErrors: { "business.hoursClose": ["Enter both times or neither"] } };
    if (values.business.timezone) {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: values.business.timezone });
      } catch {
        return { ok: false, error: "Unknown timezone.", fieldErrors: { "business.timezone": ["Use an IANA timezone, e.g. America/Los_Angeles"] } };
      }
    }
    const prev = await SiteSettings.findOne({ key: "main" }, "content").lean();
    await SiteSettings.updateOne({ key: "main" }, { $set: { content: values } }, { upsert: true });
    await releaseUploads(contentImages(prev?.content as never), contentImages(values as never));
    updateTag(TAGS.content);
    return { ok: true, message: "Page content saved." };
  });
}

/* ---------------- Submissions ---------------- */

export async function setAppointmentStatus(input: unknown) {
  return adminAction(z.object({ id: idSchema, status: z.enum(appointmentStatuses) }), input, async ({ id, status }) => {
    const r = await Appointment.updateOne({ _id: id }, { status });
    return r.matchedCount ? { ok: true, message: `Appointment marked ${status}.` } : notFound;
  });
}

export async function deleteAppointment(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const r = await Appointment.deleteOne({ _id: id });
    return r.deletedCount ? { ok: true, message: "Appointment deleted." } : notFound;
  });
}

export async function setOrderStatus(input: unknown) {
  return adminAction(z.object({ id: idSchema, status: z.enum(orderStatuses) }), input, async ({ id, status }) => {
    const r = await Order.updateOne({ _id: id }, { orderStatus: status });
    return r.matchedCount ? { ok: true, message: `Order marked ${status}.` } : notFound;
  });
}

export async function deleteInquiry(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const r = await ContactInquiry.deleteOne({ _id: id });
    return r.deletedCount ? { ok: true, message: "Inquiry deleted." } : notFound;
  });
}

export async function deleteSubscriber(input: unknown) {
  return adminAction(z.object({ id: idSchema }), input, async ({ id }) => {
    const r = await NewsletterSubscriber.deleteOne({ _id: id });
    return r.deletedCount ? { ok: true, message: "Subscriber removed." } : notFound;
  });
}
