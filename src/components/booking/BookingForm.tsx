"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Leaf, Activity, Apple, Brain, Package, Crown, Gem } from "lucide-react";
import { appointmentSchema, isBookableDate, type AppointmentInput } from "@/lib/validation";
import type { WellnessPackage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { postJson } from "@/lib/client-api";
import { formatMoney, cn } from "@/lib/utils";
import { toast } from "@/store/toast";
import { Field, a11y } from "@/components/forms/Field";
import { Button } from "@/components/ui/Button";

const steps = ["Therapy", "Package", "Preferred Time", "Your Details", "Review"] as const;
const stepFields: FieldPath<AppointmentInput>[][] = [["selectedService"], ["selectedPackage"], ["preferredDate", "preferredTime"], ["customerName", "email", "phone", "schedulingNotes", "consent"], []];
const serviceIcons: Record<string, typeof Leaf> = { "nerve-therapy": Brain, "physical-therapy": Activity, "nutritional-therapy": Apple, "herbal-therapy": Leaf, package: Package };
const packageIcons = { silver: Leaf, gold: Crown, platinum: Gem } as const;

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

interface Props {
  timezone: string | null;
  services: { id: string; label: string }[];
  packages: WellnessPackage[];
  hours: { open: string; close: string } | null;
  openingDays: string;
}

export function BookingForm({ timezone, services: bookingServiceOptions, packages, hours, openingDays }: Props) {
  const getPackage = (id: string | null | undefined) => packages.find((p) => p.id === id);
  const sp = useSearchParams();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ ref: string } | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const initialPackage = getPackage(sp.get("package"))?.id;
  const initialService = bookingServiceOptions.find((o) => o.id === sp.get("service"))?.id ?? (initialPackage ? "package" : undefined);

  const { register, handleSubmit, trigger, control, setError, formState: { errors, isSubmitting } } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { selectedService: initialService, selectedPackage: initialPackage, schedulingNotes: "" },
    mode: "onTouched",
  });
  const v = useWatch({ control });

  useEffect(() => {
    if (step > 0) topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [step, reduce]);

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (step === 2 && v.preferredDate && !isBookableDate(v.preferredDate, siteConfig.bookableWeekdays)) {
      setError("preferredDate", { message: "Please choose a future weekday (Monday to Friday)." });
      return;
    }
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const onSubmit = async (values: AppointmentInput) => {
    const res = await postJson<{ bookingReference: string }>("/api/appointments", values);
    if (res.ok) {
      setResult({ ref: res.data.bookingReference });
      toast.success("Your appointment request has been received.");
    } else {
      if (res.fieldErrors) for (const [k, msgs] of Object.entries(res.fieldErrors)) setError(k as FieldPath<AppointmentInput>, { message: msgs[0] });
      toast.error(res.error);
    }
  };

  const pkg = getPackage(v.selectedPackage);
  const serviceLabel = bookingServiceOptions.find((o) => o.id === v.selectedService)?.label;
  const [minDate] = useState(todayISO);

  if (result)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-2xl rounded-2xl border border-gold/50 bg-white p-8 text-center shadow-xl sm:p-12" role="status">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-gold text-ink"><CheckCircle2 className="size-10" aria-hidden /></span>
        <h2 className="mt-6 font-display text-3xl font-extrabold">Request Received</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/80">
          Thank you for choosing Plant Physics. Your appointment request has been received. Our team will contact you to confirm your preferred appointment date and time.
        </p>
        <p className="mt-6 inline-block rounded-lg bg-ivory px-5 py-3 font-mono text-sm">Reference: <strong>{result.ref}</strong></p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-lg bg-ink px-6 font-bold text-white hover:bg-charcoal">Back to Home</Link>
          <Link href="/products" className="inline-flex h-12 items-center justify-center rounded-lg border border-ink/20 px-6 font-bold hover:border-ink">Explore Products</Link>
        </div>
      </motion.div>
    );

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* Stepper */}
      <ol className="mb-10 grid grid-cols-5 gap-2" aria-label="Booking progress">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-col items-center gap-2 text-center" aria-current={i === step ? "step" : undefined}>
            <span className={cn("grid size-10 place-items-center rounded-full border-2 font-display text-sm font-bold transition-colors", i < step ? "border-gold bg-gold text-ink" : i === step ? "border-brand-red bg-brand-red text-white" : "border-black/15 bg-white text-muted")}>
              {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("hidden text-xs font-semibold sm:block", i === step ? "text-ink" : "text-muted")}>{label}</span>
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)] sm:p-10">
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={reduce ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
            {step === 0 && (
              <fieldset>
                <legend className="font-display text-2xl font-extrabold">Select your therapy</legend>
                <p className="mt-2 text-muted">Choose the service you are interested in.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {bookingServiceOptions.map((o) => {
                    const Icon = serviceIcons[o.id] ?? Leaf;
                    const active = v.selectedService === o.id;
                    return (
                      <label key={o.id} className={cn("flex cursor-pointer items-center gap-4 rounded-xl border-2 p-5 transition", active ? "border-gold bg-gold/10" : "border-black/10 hover:border-gold/60")}>
                        <input type="radio" value={o.id} className="sr-only" {...register("selectedService")} />
                        <span className={cn("grid size-11 place-items-center rounded-lg", active ? "bg-ink text-gold" : "bg-ivory text-ink")}><Icon className="size-5" aria-hidden /></span>
                        <span className="font-display font-bold">{o.label}</span>
                        {active && <Check className="ml-auto size-5 text-gold-deep" aria-hidden />}
                      </label>
                    );
                  })}
                </div>
                {errors.selectedService && <p role="alert" className="mt-4 text-sm font-medium text-brand-red">{errors.selectedService.message}</p>}
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="font-display text-2xl font-extrabold">Select your package</legend>
                <p className="mt-2 text-muted">Every appointment is booked under one of our wellness packages.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {packages.map((p) => {
                    const Icon = packageIcons[p.style] ?? Leaf;
                    const active = v.selectedPackage === p.id;
                    return (
                      <label key={p.id} className={cn("flex cursor-pointer flex-col rounded-xl border-2 p-5 transition", active ? "border-gold bg-gold/10" : "border-black/10 hover:border-gold/60")}>
                        <input type="radio" value={p.id} className="sr-only" {...register("selectedPackage")} />
                        <span className="flex items-center justify-between">
                          <Icon className="size-6 text-gold-deep" aria-hidden />
                          {active && <Check className="size-5 text-gold-deep" aria-hidden />}
                        </span>
                        <span className="mt-4 font-display text-lg font-extrabold uppercase">{p.name}</span>
                        <span className="font-display text-2xl font-extrabold">{formatMoney(p.priceInMinorUnits)}</span>
                        <ul className="mt-3 space-y-1 text-sm text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                      </label>
                    );
                  })}
                </div>
                {errors.selectedPackage && <p role="alert" className="mt-4 text-sm font-medium text-brand-red">{errors.selectedPackage.message}</p>}
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="font-display text-2xl font-extrabold">Preferred appointment</legend>
                <p className="mt-2 text-muted">
                  Choose your preferred date and time ({openingDays}). This is a request — our team will contact you to confirm availability.
                  {timezone && <> Times are in <strong>{timezone}</strong>.</>}
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <Field id="preferredDate" label="Preferred date" required error={errors.preferredDate?.message} hint="Monday to Friday only">
                    <input type="date" min={minDate} className="field" {...a11y("preferredDate", errors.preferredDate?.message, true)} {...register("preferredDate")} />
                  </Field>
                  <Field id="preferredTime" label="Preferred time" required error={errors.preferredTime?.message} hint={hours ? `Between ${hours.open} and ${hours.close}` : "Your preferred time — subject to confirmation"}>
                    <input type="time" step={1800} min={hours?.open} max={hours?.close} className="field" {...a11y("preferredTime", errors.preferredTime?.message, true)} {...register("preferredTime")} />
                  </Field>
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend className="font-display text-2xl font-extrabold">Your details</legend>
                <p className="mt-2 text-muted">We only use these details to contact you about your appointment. Please do not include medical records or sensitive health information.</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <Field id="customerName" label="Full name" required error={errors.customerName?.message} className="sm:col-span-2">
                    <input autoComplete="name" className="field" {...a11y("customerName", errors.customerName?.message)} {...register("customerName")} />
                  </Field>
                  <Field id="email" label="Email address" required error={errors.email?.message}>
                    <input type="email" autoComplete="email" className="field" {...a11y("email", errors.email?.message)} {...register("email")} />
                  </Field>
                  <Field id="phone" label="Phone number" required error={errors.phone?.message}>
                    <input type="tel" autoComplete="tel" className="field" {...a11y("phone", errors.phone?.message)} {...register("phone")} />
                  </Field>
                  <Field id="schedulingNotes" label="Scheduling notes (optional)" error={errors.schedulingNotes?.message} hint="For scheduling only, e.g. best time to call. No health details please." className="sm:col-span-2">
                    <textarea rows={3} maxLength={500} className="field resize-none" {...a11y("schedulingNotes", errors.schedulingNotes?.message, true)} {...register("schedulingNotes")} />
                  </Field>
                </div>
                <label className="mt-6 flex items-start gap-3 text-sm text-ink/80">
                  <input type="checkbox" className="mt-0.5 size-5 accent-brand-red" aria-invalid={!!errors.consent} {...register("consent")} />
                  <span>I agree that Plant Physics may store my details to process this appointment request, as described in the <Link href="/privacy" className="font-semibold text-brand-red underline" target="_blank">Privacy Policy</Link>.</span>
                </label>
                {errors.consent && <p role="alert" className="mt-2 text-sm font-medium text-brand-red">{errors.consent.message}</p>}
              </fieldset>
            )}

            {step === 4 && (
              <div>
                <h2 className="font-display text-2xl font-extrabold">Review your request</h2>
                <p className="mt-2 text-muted">Please check everything before submitting.</p>
                <dl className="mt-8 divide-y divide-black/10 rounded-xl border border-black/10">
                  {[
                    ["Therapy", serviceLabel, 0],
                    ["Package", pkg ? `${pkg.name} — ${formatMoney(pkg.priceInMinorUnits)}` : "—", 1],
                    ["Preferred date", v.preferredDate, 2],
                    ["Preferred time", `${v.preferredTime ?? ""}${timezone ? ` (${timezone})` : ""}`, 2],
                    ["Name", v.customerName, 3],
                    ["Email", v.email, 3],
                    ["Phone", v.phone, 3],
                    ["Notes", v.schedulingNotes || "—", 3],
                  ].map(([k, val, s]) => (
                    <div key={k as string} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
                      <dt className="text-sm text-muted">{k}</dt>
                      <dd className="flex items-center gap-3 text-right font-semibold">
                        <span className="break-all">{val as string}</span>
                        <button type="button" onClick={() => setStep(s as number)} className="text-xs font-bold text-brand-red underline">Edit</button>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm text-muted">No payment is taken now. Your request will remain pending until our team confirms it with you.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-black/10 pt-6">
          <Button type="button" variant="outline-dark" onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn(step === 0 && "invisible")}>
            <ArrowLeft className="size-4" aria-hidden /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button type="button" variant="red" onClick={next}>Continue <ArrowRight className="size-4" aria-hidden /></Button>
          ) : (
            <Button type="submit" variant="red" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Submitting…</> : <>Submit Request <ArrowRight className="size-4" aria-hidden /></>}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
