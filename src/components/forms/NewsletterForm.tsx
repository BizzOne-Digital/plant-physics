"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowRight } from "lucide-react";
import { newsletterSchema, type NewsletterInput } from "@/lib/validation";
import { postJson } from "@/lib/client-api";
import { toast } from "@/store/toast";
import { useState } from "react";
import Link from "next/link";

export function NewsletterForm() {
  const [done, setDone] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: NewsletterInput) => {
    const res = await postJson("/api/newsletter", values);
    if (res.ok) {
      setDone(res.message ?? "Thank you for subscribing.");
      toast.success(res.message ?? "Subscribed.");
      reset();
    } else toast.error(res.error);
  };

  if (done) return <p role="status" className="rounded-xl border border-gold/40 bg-white/5 p-5 text-white">{done}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "nl-email-err" : undefined}
          className="h-14 flex-1 rounded-lg border border-white/15 bg-white px-5 text-ink placeholder:text-muted focus:ring-2 focus:ring-gold focus:outline-none"
          {...register("email")}
        />
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
        <button disabled={isSubmitting} className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-brand-red px-8 font-display font-bold text-white transition hover:bg-brand-red-dark disabled:opacity-60">
          {isSubmitting ? <Loader2 className="size-5 animate-spin" /> : <>Subscribe <ArrowRight className="size-4" /></>}
        </button>
      </div>
      {errors.email && <p id="nl-email-err" className="mt-2 text-sm text-[#ff8a99]">{errors.email.message}</p>}
      <label className="mt-4 flex items-start gap-3 text-sm text-white/65">
        <input type="checkbox" className="mt-1 size-4 accent-gold" {...register("consent")} aria-invalid={!!errors.consent} />
        <span>
          I agree to receive occasional wellness updates from Plant Physics and accept the <Link href="/privacy" className="text-gold underline">Privacy Policy</Link>. I can unsubscribe at any time.
        </span>
      </label>
      {errors.consent && <p className="mt-1 text-sm text-[#ff8a99]">{errors.consent.message}</p>}
    </form>
  );
}
