"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductFilters({ categories }: { categories: { id: string; label: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [min, setMin] = useState(sp.get("min") ?? "");
  const [max, setMax] = useState(sp.get("max") ?? "");
  const category = sp.get("category") ?? "";
  const sort = sp.get("sort") ?? "featured";

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("page");
    start(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  // Debounced search
  useEffect(() => {
    if (q === (sp.get("q") ?? "")) return;
    const t = setTimeout(() => update({ q: q.trim() }), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const hasFilters = Boolean(sp.get("q") || category || sp.get("min") || sp.get("max") || sort !== "featured");

  return (
    <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input id="product-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" maxLength={80} className="field pl-12" />
        </div>
        <div className="flex gap-3">
          <label htmlFor="sort" className="sr-only">Sort products</label>
          <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? "" : e.target.value })} className="field w-auto min-w-48 cursor-pointer">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A – Z</option>
            <option value="name-desc">Name: Z – A</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[{ id: "", label: "All" }, ...categories].map((c) => (
            <button
              key={c.id}
              onClick={() => update({ category: c.id })}
              aria-pressed={category === c.id}
              className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition", category === c.id ? "border-ink bg-ink text-white" : "border-black/15 hover:border-ink")}
            >
              {c.label}
            </button>
          ))}
        </div>
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            update({ min, max });
          }}
        >
          <SlidersHorizontal className="size-4 text-muted" aria-hidden />
          <label htmlFor="min" className="sr-only">Minimum price</label>
          <input id="min" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} placeholder="Min $" className="field h-10 w-24 py-2" />
          <span className="text-muted">–</span>
          <label htmlFor="max" className="sr-only">Maximum price</label>
          <input id="max" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} placeholder="Max $" className="field h-10 w-24 py-2" />
          <button className="h-10 rounded-lg bg-ink px-4 text-sm font-bold text-white hover:bg-charcoal">Apply</button>
        </form>
      </div>
      <div className="flex min-h-6 items-center justify-between text-sm">
        {pending ? <span className="flex items-center gap-2 text-muted"><Loader2 className="size-4 animate-spin" aria-hidden /> Updating…</span> : <span />}
        {hasFilters && (
          <button
            onClick={() => {
              setQ(""); setMin(""); setMax("");
              start(() => router.replace(pathname, { scroll: false }));
            }}
            className="flex items-center gap-1 font-semibold text-brand-red hover:underline"
          >
            <X className="size-4" aria-hidden /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
