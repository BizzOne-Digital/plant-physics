"use client";
import { useState, useTransition } from "react";
import type { ActionResult } from "@/lib/action-result";
import { useAdminSubmit } from "./useAdminSubmit";
import { cn } from "@/lib/utils";

const tone: Record<string, string> = {
  pending: "bg-gold/20 text-ink",
  confirmed: "bg-emerald-100 text-emerald-900",
  processing: "bg-blue-100 text-blue-900",
  completed: "bg-emerald-100 text-emerald-900",
  fulfilled: "bg-emerald-100 text-emerald-900",
  cancelled: "bg-black/10 text-muted",
};

export function StatusSelect({ id, value, options, action, label }: { id: string; value: string; options: readonly string[]; action: (input: { id: string; status: string }) => Promise<ActionResult<unknown>>; label: string }) {
  const [current, setCurrent] = useState(value);
  const [pending, start] = useTransition();
  const submit = useAdminSubmit();
  return (
    <select
      aria-label={label}
      value={current}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        const prev = current;
        setCurrent(next);
        start(async () => {
          if (!(await submit(action({ id, status: next })))) setCurrent(prev);
        });
      }}
      className={cn("cursor-pointer rounded-full border-0 px-3 py-1.5 text-xs font-bold capitalize focus:ring-2 focus:ring-gold disabled:opacity-60", tone[current] ?? "bg-mist")}
    >
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
