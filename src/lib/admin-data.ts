import "server-only";
import { connectDB } from "./db";
import { requireAdminPage } from "./auth";

/** Every admin page loader goes through this: verifies the session again, then connects. */
export async function adminLoad<T>(fn: () => Promise<T>): Promise<T> {
  await requireAdminPage();
  await connectDB();
  return fn();
}

/** Mongo lean docs -> plain JSON-safe objects for client components. */
export function plain<T>(v: unknown): T {
  return JSON.parse(JSON.stringify(v)) as T;
}
