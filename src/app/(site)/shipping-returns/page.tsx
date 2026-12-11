import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Shipping & Returns", alternates: { canonical: "/shipping-returns" } };

export default function Page() {
  return (
    <LegalPage title="Shipping & Returns">
      <h2>Shipping</h2>
      <p>Shipping regions, rates and delivery times will be published here once confirmed. Applicable shipping charges are shown before payment.</p>
      <h2>Returns &amp; refunds</h2>
      <p>Our returns and refund policy will be published here once confirmed. For any issue with an order, please contact {siteConfig.contact.email} or call {siteConfig.contact.phoneDisplay}.</p>
    </LegalPage>
  );
}
