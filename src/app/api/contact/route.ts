import { createHash } from "node:crypto";
import { contactSchema } from "@/lib/validation";
import { clientIp, fail, ok, readJson, validationFail } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { connectDB } from "@/lib/db";
import { env, isDbConfigured } from "@/lib/env";
import { layout, sendMail } from "@/lib/mail";
import { ContactInquiry } from "@/models/ContactInquiry";

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000)) return fail("Too many requests. Please try again shortly.", 429);
  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return fail("Invalid request.");
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return validationFail(parsed.error);
  const d = parsed.data;
  if (d.website) return ok(null);
  if (!isDbConfigured()) return fail("Our contact form is temporarily unavailable. Please call or email us directly.", 503);
  const fingerprint = createHash("sha256").update(`${d.email}|${d.subject}|${d.message}`).digest("hex");
  try {
    await connectDB();
    const dup = await ContactInquiry.exists({ fingerprint, createdAt: { $gt: new Date(Date.now() - 3600_000) } });
    if (dup) return ok(null, "Your message was already received.");
    await ContactInquiry.create({ name: d.name, email: d.email, phone: d.phone ?? "", subject: d.subject, message: d.message, fingerprint });
    await sendMail({
      to: env.businessEmail,
      replyTo: d.email,
      subject: `Website inquiry: ${d.subject}`,
      html: layout("New website inquiry", [["Name", d.name], ["Email", d.email], ["Phone", d.phone || "—"], ["Subject", d.subject], ["Message", d.message]]),
    });
    return ok(null, "Thank you. Your message has been received.", 201);
  } catch (e) {
    console.error("[contact]", (e as Error).message);
    return fail("We couldn't send your message right now. Please try again or contact us directly.", 500);
  }
}
