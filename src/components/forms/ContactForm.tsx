"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { postJson } from "@/lib/client-api";
import { toast } from "@/store/toast";
import { Field, a11y } from "./Field";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactInput) => {
    const res = await postJson("/api/contact", values);
    if (res.ok) {
      setSent(true);
      reset();
      toast.success(res.message ?? "Message sent.");
    } else {
      if (res.fieldErrors) for (const [k, m] of Object.entries(res.fieldErrors)) setError(k as FieldPath<ContactInput>, { message: m[0] });
      toast.error(res.error);
    }
  };

  if (sent)
    return (
      <div className="rounded-2xl border border-gold/50 bg-white p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto size-14 text-gold-deep" aria-hidden />
        <h2 className="mt-5 font-display text-2xl font-bold">Thank you for reaching out</h2>
        <p className="mt-3 text-muted">Your message has been received. Our team will get back to you as soon as possible.</p>
        <Button variant="outline-dark" className="mt-8" onClick={() => setSent(false)}>Send another message</Button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)] sm:p-10">
      <h2 className="font-display text-2xl font-extrabold">Send Us a Message</h2>
      <p className="mt-2 text-muted">Please don&apos;t include medical records or sensitive health information.</p>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" required error={errors.name?.message}>
          <input autoComplete="name" className="field" {...a11y("c-name", errors.name?.message)} {...register("name")} />
        </Field>
        <Field id="c-email" label="Email" required error={errors.email?.message}>
          <input type="email" autoComplete="email" className="field" {...a11y("c-email", errors.email?.message)} {...register("email")} />
        </Field>
        <Field id="c-phone" label="Phone (optional)" error={errors.phone?.message}>
          <input type="tel" autoComplete="tel" className="field" {...a11y("c-phone", errors.phone?.message)} {...register("phone")} />
        </Field>
        <Field id="c-subject" label="Subject" required error={errors.subject?.message}>
          <input className="field" {...a11y("c-subject", errors.subject?.message)} {...register("subject")} />
        </Field>
        <Field id="c-message" label="Message" required error={errors.message?.message} className="sm:col-span-2">
          <textarea rows={6} maxLength={3000} className="field resize-y" {...a11y("c-message", errors.message?.message)} {...register("message")} />
        </Field>
      </div>
      <label className="mt-6 flex items-start gap-3 text-sm text-ink/80">
        <input type="checkbox" className="mt-0.5 size-5 accent-brand-red" aria-invalid={!!errors.consent} {...register("consent")} />
        <span>I agree that Plant Physics may store my details to respond to my inquiry, as described in the <Link href="/privacy" className="font-semibold text-brand-red underline">Privacy Policy</Link>.</span>
      </label>
      {errors.consent && <p role="alert" className="mt-2 text-sm font-medium text-brand-red">{errors.consent.message}</p>}
      <Button type="submit" variant="red" size="lg" className="mt-8 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? <><Loader2 className="size-5 animate-spin" aria-hidden /> Sending…</> : <><Send className="size-4" aria-hidden /> Send Message</>}
      </Button>
    </form>
  );
}
