"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, ShoppingCart, X, Phone, Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/config/site";
import { cartCount, useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { useLockBody } from "@/hooks/useLockBody";
import { useEscape } from "@/hooks/useEscape";
import { SearchDialog } from "./SearchDialog";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.open);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;

  useEffect(() => {
    useCart.persist.rehydrate();
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLockBody(menuOpen);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useEscape(menuOpen, closeMenu);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-gold/30 bg-ink/95 backdrop-blur transition-shadow duration-300",
          scrolled && "shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]",
        )}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "group relative px-3 py-2 font-display text-[15px] font-semibold text-white/85 transition hover:text-white",
                      isActive(l.href) && "text-white",
                    )}
                  >
                    {l.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-brand-red transition-transform duration-300 group-hover:scale-x-100",
                        isActive(l.href) && "scale-x-100",
                      )}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1 text-white">
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2.5 transition hover:bg-white/10 hover:text-gold" aria-label="Search products">
              <Search className="size-5" />
            </button>
            <button onClick={openCart} className="relative rounded-full p-2.5 transition hover:bg-white/10 hover:text-gold" aria-label={`Open cart, ${count} items`}>
              <ShoppingCart className="size-5" />
              <span
                className={cn(
                  "absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-brand-red px-1 text-[10px] leading-[18px] font-bold text-white transition-transform",
                  count === 0 && "scale-0",
                )}
                aria-hidden
              >
                {count}
              </span>
            </button>
            <button onClick={() => setMenuOpen(true)} className="rounded-full p-2.5 transition hover:bg-white/10 lg:hidden" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-nav">
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeMenu} />
            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[61] flex w-[86%] max-w-sm flex-col border-l border-gold/30 bg-ink text-white lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
                <Logo compact />
                <button onClick={closeMenu} className="rounded-full p-2 hover:bg-white/10" aria-label="Close menu" autoFocus>
                  <X className="size-6" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="space-y-1">
                  {navLinks.map((l, i) => (
                    <motion.li key={l.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                      <Link
                        href={l.href}
                        onClick={closeMenu}
                        aria-current={isActive(l.href) ? "page" : undefined}
                        className={cn("flex items-center justify-between rounded-lg px-4 py-3.5 font-display text-lg font-semibold transition hover:bg-white/5", isActive(l.href) && "bg-white/5 text-gold")}
                      >
                        {l.label}
                        {isActive(l.href) && <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-white/10 p-5 text-sm text-white/80">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 hover:text-gold"><Phone className="size-4 text-gold" /> {siteConfig.contact.phoneDisplay}</a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-gold"><Mail className="size-4 text-gold" /> {siteConfig.contact.email}</a>
                <a href={siteConfig.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold"><MessageCircle className="size-4 text-gold" /> WhatsApp</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
