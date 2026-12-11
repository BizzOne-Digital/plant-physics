import type { Metadata, Viewport } from "next";
import { Manrope, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/Toaster";
import { siteConfig } from "@/config/site";

const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Plant Physics | Herbal Wellness, Therapies & Natural Products", template: "%s | Plant Physics" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: { type: "website", siteName: siteConfig.name, locale: "en_US", images: [{ url: "/images/hero/hero-desktop.webp", width: 2400, height: 1200, alt: "Plant Physics herbal wellness" }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0A0A0A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} ${cormorant.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
