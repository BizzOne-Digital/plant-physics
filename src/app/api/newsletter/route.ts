import { newsletterSchema } from "@/lib/validation";
import { clientIp, fail, ok, readJson, validationFail } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { connectDB } from "@/lib/db";
import { isDbConfigured } from "@/lib/env";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";

export async function POST(req: Request) {
  if (!rateLimit(`news:${clientIp(req)}`, 5, 10 * 60_000)) return fail("Too many requests. Please try again shortly.", 429);
  let body: unknown;
  try {
    body = await readJson(req, 2000);
  } catch {
    return fail("Invalid request.");
  }
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) return validationFail(parsed.error);
  if (parsed.data.website) return ok(null);
  if (!isDbConfigured()) return fail("Subscriptions are temporarily unavailable. Please try again later.", 503);
  try {
    await connectDB();
    const res = await NewsletterSubscriber.updateOne(
      { email: parsed.data.email },
      { $setOnInsert: { email: parsed.data.email, consentAt: new Date() } },
      { upsert: true },
    );
    if (res.upsertedCount === 0) return ok({ alreadySubscribed: true }, "You're already subscribed. Thank you for staying connected.");
    return ok({ alreadySubscribed: false }, "Thank you for subscribing to Plant Physics updates.", 201);
  } catch (e) {
    console.error("[newsletter]", (e as Error).message);
    return fail("We couldn't save your subscription. Please try again.", 500);
  }
}
