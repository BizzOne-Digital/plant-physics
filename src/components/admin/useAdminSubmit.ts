"use client";
import { useRouter } from "next/navigation";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ActionResult } from "@/lib/action-result";
import { toast } from "@/store/toast";

/** Runs a server action, shows toasts, maps field errors and optionally navigates after success. */
export function useAdminSubmit<T extends FieldValues>(setError?: UseFormSetError<T>) {
  const router = useRouter();
  return async (promise: Promise<ActionResult<unknown>>, opts: { redirectTo?: string; onSuccess?: () => void } = {}) => {
    const res = await promise;
    if (res.ok) {
      toast.success(res.message ?? "Saved.");
      opts.onSuccess?.();
      if (opts.redirectTo) router.push(opts.redirectTo);
      router.refresh();
      return true;
    }
    if (res.fieldErrors && setError) {
      for (const [k, m] of Object.entries(res.fieldErrors)) {
        const key = k.startsWith("values.") ? k.slice(7) : k;
        setError(key as Path<T>, { message: m[0] });
      }
    }
    toast.error(res.error);
    if (res.error.includes("session has expired")) router.push("/admin/login");
    return false;
  };
}
