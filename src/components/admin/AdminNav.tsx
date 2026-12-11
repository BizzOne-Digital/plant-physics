"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Package, Sparkles, Gem, Images, FileText, CalendarCheck, ShoppingBag, Mail, Users, Menu, X, ExternalLink, LogOut } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { logoutAction } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const groups = [
  { title: "Overview", links: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "Content",
    links: [
      { href: "/admin/content", label: "Page Content", icon: FileText },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/services", label: "Services", icon: Sparkles },
      { href: "/admin/packages", label: "Packages", icon: Gem },
      { href: "/admin/gallery", label: "Gallery", icon: Images },
    ],
  },
  {
    title: "Submissions",
    links: [
      { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
      { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
      { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
      { href: "/admin/subscribers", label: "Subscribers", icon: Users },
    ],
  },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-3 px-6 py-6 text-white" onClick={() => setOpen(false)}>
        <LogoMark className="h-8 w-11" />
        <span className="leading-tight">
          <span className="block font-display text-sm font-extrabold tracking-wider uppercase">Plant Physics</span>
          <span className="text-[11px] font-semibold tracking-widest text-gold uppercase">Admin</span>
        </span>
      </Link>
      <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 pb-6">
        {groups.map((g) => (
          <div key={g.title} className="mt-4">
            <p className="px-3 pb-2 text-[11px] font-bold tracking-widest text-white/40 uppercase">{g.title}</p>
            <ul className="space-y-0.5">
              {g.links.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active(href) ? "page" : undefined}
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition", active(href) ? "bg-gold text-ink" : "text-white/75 hover:bg-white/5 hover:text-white")}
                  >
                    <Icon className="size-4" aria-hidden /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="space-y-2 border-t border-white/10 p-4 text-sm">
        <Link href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white">
          <ExternalLink className="size-4" aria-hidden /> View website
        </Link>
        <p className="truncate px-3 text-xs text-white/40" title={email}>{email}</p>
        <form action={logoutAction}>
          <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-white/70 hover:bg-brand-red hover:text-white">
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between bg-ink px-4 text-white lg:hidden">
        <span className="font-display text-sm font-extrabold tracking-wider uppercase">Plant Physics Admin</span>
        <button onClick={() => setOpen(true)} aria-label="Open admin menu" className="rounded-lg p-2 hover:bg-white/10"><Menu className="size-5" /></button>
      </div>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-ink lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-ink">
            <button onClick={() => setOpen(false)} aria-label="Close admin menu" className="absolute right-3 top-5 rounded-lg p-2 text-white hover:bg-white/10"><X className="size-5" /></button>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}
