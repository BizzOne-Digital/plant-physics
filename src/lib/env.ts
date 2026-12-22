import "server-only";

/** Server-side env access. Never import this from client components. */
export const env = {
  mongoUri: process.env.MONGODB_URI,
  stripeSecret: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  fromEmail: process.env.FROM_EMAIL,
  businessEmail: process.env.BUSINESS_EMAIL ?? "plantphysics@plantphysics.com",
  timezone: process.env.BUSINESS_TIMEZONE || null,
  isProduction: process.env.NODE_ENV === "production",
};

export const isDbConfigured = () => Boolean(env.mongoUri);
export const isStripeConfigured = () => Boolean(env.stripeSecret && env.stripeWebhookSecret);
export const isSmtpConfigured = () => Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.fromEmail);
