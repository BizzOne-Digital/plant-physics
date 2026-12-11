import "server-only";
import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import type { ApiResult } from "@/types";

export function ok<T>(data: T, message?: string, status = 200) {
  return NextResponse.json<ApiResult<T>>({ ok: true, data, message }, { status, headers: { "Cache-Control": "no-store" } });
}

export function fail(error: string, status = 400, fieldErrors?: Record<string, string[]>) {
  return NextResponse.json<ApiResult>({ ok: false, error, fieldErrors }, { status, headers: { "Cache-Control": "no-store" } });
}

export function validationFail(err: ZodError) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".");
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fail("Please check the highlighted fields.", 422, fieldErrors);
}

export async function readJson(req: Request, maxBytes = 20_000): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("Payload too large");
  return JSON.parse(text);
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
