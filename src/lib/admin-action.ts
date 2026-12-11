import "server-only";
import type { ZodError, ZodType } from "zod";
import { connectDB } from "./db";
import { requireAdmin, UnauthorizedError } from "./auth";
import type { ActionResult } from "./action-result";

export function zodFail(err: ZodError): ActionResult<never> {
  const fieldErrors: Record<string, string[]> = {};
  for (const i of err.issues) (fieldErrors[i.path.join(".")] ??= []).push(i.message);
  return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
}

/**
 * Wraps every admin mutation: verifies the session, validates input, connects to the DB and
 * converts unexpected errors (including duplicate keys) into friendly messages.
 */
export async function adminAction<S extends ZodType, R>(schema: S, input: unknown, run: (data: S["_output"]) => Promise<ActionResult<R>>): Promise<ActionResult<R>> {
  try {
    await requireAdmin();
  } catch (e) {
    if (e instanceof UnauthorizedError) return { ok: false, error: "Your session has expired. Please sign in again." };
    throw e;
  }
  const parsed = schema.safeParse(input);
  if (!parsed.success) return zodFail(parsed.error);
  try {
    await connectDB();
    return await run(parsed.data);
  } catch (e) {
    const err = e as { code?: number; keyValue?: Record<string, unknown>; message: string };
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue ?? {})[0] ?? "value";
      return { ok: false, error: `That ${field} is already in use.`, fieldErrors: { [field]: [`This ${field} is already in use`] } };
    }
    console.error("[admin]", err.message);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
