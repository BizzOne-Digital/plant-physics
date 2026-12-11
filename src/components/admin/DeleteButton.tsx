"use client";
import { useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import type { ActionResult } from "@/lib/action-result";
import { useAdminSubmit } from "./useAdminSubmit";

export function DeleteButton({ action, id, label, redirectTo }: { action: (input: { id: string }) => Promise<ActionResult<unknown>>; id: string; label: string; redirectTo?: string }) {
  const [pending, start] = useTransition();
  const submit = useAdminSubmit();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm(`Delete ${label}? This cannot be undone.`)) return;
        start(async () => {
          await submit(action({ id }), { redirectTo });
        });
      }}
      className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-bold text-brand-red transition hover:border-brand-red hover:bg-brand-red/5 disabled:opacity-50"
      aria-label={`Delete ${label}`}
    >
      {pending ? <Loader2 className="size-3.5 animate-spin" aria-hidden /> : <Trash2 className="size-3.5" aria-hidden />} Delete
    </button>
  );
}
