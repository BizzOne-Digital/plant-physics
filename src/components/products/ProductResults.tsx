import Link from "next/link";
import { SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import { queryProducts, parseProductQuery } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { ComingSoon } from "./ComingSoon";
import { cn } from "@/lib/utils";

type SP = Record<string, string | string[] | undefined>;

export async function ProductResults({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const query = parseProductQuery(sp);
  const { items, total, page, pageCount } = await queryProducts(query);
  const anyFilter = Boolean(query.q || query.category || query.min != null || query.max != null);

  if (total === 0 && !anyFilter) return <ComingSoon />;
  if (total === 0)
    return (
      <div className="rounded-2xl border border-dashed border-black/20 bg-white p-12 text-center">
        <SearchX className="mx-auto size-12 text-muted" aria-hidden />
        <h2 className="mt-4 font-display text-xl font-bold">No products match your search</h2>
        <p className="mt-2 text-muted">Try a different keyword, category or price range.</p>
        <Link href="/products" className="mt-6 inline-block font-semibold text-brand-red underline">View all products</Link>
      </div>
    );

  const pageHref = (p: number) => {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (typeof v === "string" && k !== "page") next.set(k, v);
    if (p > 1) next.set("page", String(p));
    return `/products${next.size ? `?${next}` : ""}`;
  };

  return (
    <>
      <p className="mb-6 text-sm text-muted" aria-live="polite">Showing {items.length} of {total} product{total === 1 ? "" : "s"}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
          <Link href={pageHref(page - 1)} aria-disabled={page === 1} className={cn("grid size-11 place-items-center rounded-lg border border-black/15", page === 1 && "pointer-events-none opacity-40")} aria-label="Previous page"><ChevronLeft className="size-5" /></Link>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={pageHref(p)} aria-current={p === page ? "page" : undefined} className={cn("grid size-11 place-items-center rounded-lg border font-bold", p === page ? "border-ink bg-ink text-white" : "border-black/15 hover:border-ink")}>{p}</Link>
          ))}
          <Link href={pageHref(page + 1)} aria-disabled={page === pageCount} className={cn("grid size-11 place-items-center rounded-lg border border-black/15", page === pageCount && "pointer-events-none opacity-40")} aria-label="Next page"><ChevronRight className="size-5" /></Link>
        </nav>
      )}
    </>
  );
}
