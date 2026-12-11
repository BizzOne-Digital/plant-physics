import { Suspense } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Logo } from "@/components/ui/Logo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[200] rounded bg-gold px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <TopBar />
      {/* Header reads the URL (active link); Suspense keeps pages for new product slugs renderable on demand. */}
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <JsonLd data={organizationJsonLd()} />
    </>
  );
}

function HeaderFallback() {
  return (
    <div className="sticky top-0 z-50 border-b border-gold/30 bg-ink/95">
      <div className="container-x flex h-[76px] items-center">
        <Logo />
      </div>
    </div>
  );
}
