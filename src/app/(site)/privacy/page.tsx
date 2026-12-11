import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains how {siteConfig.name} collects and uses information submitted through this website.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Appointment requests: name, email, phone, preferred date/time, selected service and package, and optional scheduling notes.</li>
        <li>Contact inquiries: name, email, optional phone, subject and message.</li>
        <li>Newsletter: email address and the date you gave consent.</li>
        <li>Orders: name, email, phone, shipping address and order details. Card payments are processed by Stripe; we never receive or store card numbers.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To respond to your request, arrange appointments, fulfil orders, and — only if you subscribed — send occasional updates.</p>
      <h2>Your choices</h2>
      <p>To access, correct or delete your information, or to unsubscribe, contact us at {siteConfig.contact.email}.</p>
      <p>{siteConfig.disclaimer}</p>
    </LegalPage>
  );
}
