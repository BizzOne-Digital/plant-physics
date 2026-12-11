export function ProductCardSkeleton({ dark = false }: { dark?: boolean }) {
  const s = dark ? "skeleton-dark" : "skeleton";
  return (
    <div className={`overflow-hidden rounded-2xl border ${dark ? "border-white/10 bg-charcoal" : "border-black/5 bg-white"}`} aria-hidden>
      <div className={`${s} aspect-square rounded-none`} />
      <div className="space-y-3 p-5">
        <div className={`${s} h-3 w-24`} />
        <div className={`${s} h-5 w-3/4`} />
        <div className={`${s} h-6 w-20`} />
        <div className="grid grid-cols-2 gap-2 pt-2"><div className={`${s} h-10`} /><div className={`${s} h-10`} /></div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6, dark = false }: { count?: number; dark?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} dark={dark} />)}
    </div>
  );
}
