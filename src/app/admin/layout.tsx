import type { Metadata } from "next";

export const metadata: Metadata = { title: { default: "Admin", template: "%s | Plant Physics Admin" }, robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#f6f5f1]">{children}</div>;
}
