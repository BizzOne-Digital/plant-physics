"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantitySelector({ value, max, onChange, small, label }: { value: number; max: number; onChange: (v: number) => void; small?: boolean; label: string }) {
  const btn = cn("grid place-items-center text-ink transition hover:bg-mist disabled:opacity-30", small ? "size-8" : "size-11");
  return (
    <div className="inline-flex items-center rounded-lg border border-black/15 bg-white" role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity"><Minus className="size-4" /></button>
      <span className={cn("min-w-8 text-center font-semibold tabular-nums", small ? "text-sm" : "text-base")} aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity"><Plus className="size-4" /></button>
    </div>
  );
}
