"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Native scroll-snap carousel: no heavy slider library, touch friendly. */
export function ProductCarousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="relative">
      <div className="mb-6 flex justify-end gap-2">
        <button onClick={() => scroll(-1)} className="grid size-11 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink" aria-label="Previous products"><ChevronLeft className="size-5" /></button>
        <button onClick={() => scroll(1)} className="grid size-11 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink" aria-label="Next products"><ChevronRight className="size-5" /></button>
      </div>
      <div ref={ref} className="-mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Featured products" role="region">
        {children}
      </div>
    </div>
  );
}
