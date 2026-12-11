import { cn } from "@/lib/utils";

export function Field({ id, label, error, hint, required, children, className }: { id: string; label: string; error?: string; hint?: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {required && <span className="text-brand-red" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className={cn("mt-1.5 text-sm font-medium text-brand-red")}>{error}</p>}
    </div>
  );
}

/** aria wiring helper */
export const a11y = (id: string, error?: string, hint?: boolean) => ({
  id,
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});
