import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

// Admin pages are per-request and authenticated: they are never prerendered or cached.
export const instant = false;

async function Guarded({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminPage();
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 lg:py-10">{children}</main>
      </div>
    </>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-dvh place-items-center"><Loader2 className="size-8 animate-spin text-gold-deep" aria-label="Loading" /></div>}>
      <Guarded>{children}</Guarded>
    </Suspense>
  );
}
