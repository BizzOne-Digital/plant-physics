export function BookingSkeleton() {
  return (
    <div role="status" aria-label="Loading booking form">
      <div className="mb-10 grid grid-cols-5 gap-2">{Array.from({ length: 5 }, (_, i) => <div key={i} className="skeleton mx-auto size-10 rounded-full" />)}</div>
      <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-10">
        <div className="skeleton h-8 w-64" />
        <div className="skeleton h-4 w-80" />
        <div className="grid gap-4 pt-4 sm:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-20" />)}</div>
      </div>
    </div>
  );
}
