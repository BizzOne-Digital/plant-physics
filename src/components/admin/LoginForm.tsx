"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Lock } from "lucide-react";
import { z } from "zod";
import { useState } from "react";
import { loginAction } from "@/app/admin/actions";
import { loginSchema } from "@/lib/admin-schemas";
import { Field, a11y } from "@/components/forms/Field";

type Values = z.input<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(loginSchema) });
  const onSubmit = async (v: Values) => {
    setError(null);
    const res = await loginAction(v);
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    } else setError(res.error);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field id="email" label="Email" error={errors.email?.message}>
        <input type="email" autoComplete="username" className="field" {...a11y("email", errors.email?.message)} {...register("email")} />
      </Field>
      <Field id="password" label="Password" error={errors.password?.message}>
        <input type="password" autoComplete="current-password" className="field" {...a11y("password", errors.password?.message)} {...register("password")} />
      </Field>
      {error && <p role="alert" className="rounded-lg bg-brand-red/10 p-3 text-sm font-medium text-brand-red">{error}</p>}
      <button type="submit" disabled={isSubmitting} className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-red font-display font-bold text-white hover:bg-brand-red-dark disabled:opacity-60">
        {isSubmitting ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Lock className="size-4" aria-hidden />} Sign in
      </button>
    </form>
  );
}
