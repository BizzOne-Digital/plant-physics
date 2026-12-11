import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>By using this website you agree to these terms.</p>
      <h2>Wellness information</h2>
      <p>{siteConfig.disclaimer} Always consult a qualified healthcare professional regarding any medical condition or before changing prescribed treatment.</p>
      <h2>Appointments</h2>
      <p>Online submissions are appointment requests. An appointment is only confirmed once our team contacts you to confirm it.</p>
      <h2>Products and pricing</h2>
      <p>Prices are shown in USD and verified at checkout. We may correct errors and limit quantities.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: {siteConfig.contact.email}.</p>
    </LegalPage>
  );
}
