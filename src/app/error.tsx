"use client";
import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="bg-ivory py-28 text-center">
      <div className="container-x">
        <h1 className="font-display text-4xl font-extrabold">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">Please try again. If the problem continues, contact us directly.</p>
        <Button variant="red" className="mt-8" onClick={reset}>Try again</Button>
      </div>
    </section>
  );
}
