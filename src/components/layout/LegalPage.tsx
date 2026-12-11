import { AlertTriangle } from "lucide-react";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="container-x max-w-3xl">
        <h1 className="h-section">{title}</h1>
        <span className="gold-rule mt-5" aria-hidden />
        <p className="mt-8 flex items-start gap-3 rounded-xl border border-gold bg-gold/15 p-4 text-sm font-medium">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
          Draft placeholder. Final wording must be reviewed and approved by the client (and their legal advisor) before launch.
        </p>
        <div className="prose-pp mt-10">{children}</div>
      </div>
    </section>
  );
}
