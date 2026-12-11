import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminHeader({ title, description, action }: { title: string; description?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-3xl font-extrabold">{title}</h1>
        {description && <p className="mt-1 text-muted">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-red px-5 font-display text-sm font-bold text-white hover:bg-brand-red-dark">
          <Plus className="size-4" aria-hidden /> {action.label}
        </Link>
      )}
    </div>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-black/10 bg-white", className)}>{children}</div>;
}

export function Table({ head, children, empty }: { head: string[]; children: React.ReactNode; empty?: boolean }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-black/10 bg-ivory text-xs font-bold tracking-wider text-muted uppercase">
            <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-black/5">{children}</tbody>
        </table>
      </div>
      {empty && <p className="p-10 text-center text-muted">Nothing here yet.</p>}
    </Card>
  );
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "bad" }) {
  const tones = { neutral: "bg-mist text-ink", good: "bg-emerald-100 text-emerald-900", warn: "bg-gold/25 text-ink", bad: "bg-brand-red/10 text-brand-red" };
  return <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-bold", tones[tone])}>{children}</span>;
}

export function Toggle({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
      <input type="checkbox" className="size-5 accent-brand-red" {...props} />
      {label}
    </label>
  );
}

export const fmtDate = (d: Date | string) => new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
