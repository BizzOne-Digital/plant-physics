"use client";
import Link from "next/link";
import { Loader2, Save } from "lucide-react";

export function FormActions({ submitting, cancelHref, label = "Save" }: { submitting: boolean; cancelHref?: string; label?: string }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-8 flex items-center justify-end gap-3 border-t border-black/10 bg-[#f6f5f1]/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:bg-white">
      {cancelHref && <Link href={cancelHref} className="inline-flex h-11 items-center rounded-lg border border-black/15 px-5 text-sm font-bold hover:border-ink">Cancel</Link>}
      <button type="submit" disabled={submitting} className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-red px-6 font-display text-sm font-bold text-white hover:bg-brand-red-dark disabled:opacity-60">
        {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />} {label}
      </button>
    </div>
  );
}

export function Section({ title, children, description }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-black/10 bg-white p-6">
      <legend className="sr-only">{title}</legend>
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
