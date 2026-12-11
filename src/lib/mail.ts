import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { env, isSmtpConfigured } from "./env";
import { siteConfig } from "@/config/site";

let transporter: Transporter | null = null;
function getTransporter() {
  if (!isSmtpConfigured()) return null;
  transporter ??= nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
  });
  return transporter;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function layout(title: string, rows: [string, string][], intro?: string) {
  const body = rows
    .map(([k, v]) => `<tr><td style="padding:8px 12px;color:#686868;width:180px;vertical-align:top">${esc(k)}</td><td style="padding:8px 12px;color:#0A0A0A">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  return `<div style="font-family:Arial,sans-serif;background:#FAF8F3;padding:24px"><div style="max-width:600px;margin:auto;background:#fff;border-top:4px solid #F5C518">
  <div style="background:#0A0A0A;color:#F5C518;padding:20px 24px;font-size:20px;font-weight:bold">${esc(siteConfig.name)}</div>
  <div style="padding:24px"><h2 style="margin:0 0 12px;color:#0A0A0A">${esc(title)}</h2>${intro ? `<p style="color:#333;line-height:1.6">${esc(intro)}</p>` : ""}
  <table style="width:100%;border-collapse:collapse;font-size:14px">${body}</table></div>
  <div style="padding:16px 24px;font-size:12px;color:#686868;border-top:1px solid #eee">${esc(siteConfig.disclaimer)}</div></div></div>`;
}

/** Sends an email if SMTP is configured. Never throws: email failures must not break submissions. */
export async function sendMail(opts: { to: string; subject: string; html: string; replyTo?: string }) {
  const t = getTransporter();
  if (!t) return { sent: false as const, reason: "smtp-not-configured" };
  try {
    await t.sendMail({ from: `"${siteConfig.name}" <${env.fromEmail}>`, ...opts });
    return { sent: true as const };
  } catch (e) {
    console.error("[mail] send failed:", (e as Error).message);
    return { sent: false as const, reason: "send-failed" };
  }
}
