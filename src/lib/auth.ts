import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "./db";
import { AdminSession } from "@/models/AdminSession";
import { AdminUser } from "@/models/AdminUser";

export const SESSION_COOKIE = "pp_admin";
const SESSION_DAYS = 7;
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export interface AdminIdentity { id: string; email: string; name: string }

/** Creates a DB-backed session; only the token hash is stored server-side. */
export async function createSession(userId: string) {
  await connectDB();
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86400_000);
  await AdminSession.create({ tokenHash: sha256(token), userId, expiresAt });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await connectDB();
    await AdminSession.deleteOne({ tokenHash: sha256(token) });
  }
  jar.delete(SESSION_COOKIE);
}

export async function getAdmin(): Promise<AdminIdentity | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  try {
    await connectDB();
    const session = await AdminSession.findOne({ tokenHash: sha256(token), expiresAt: { $gt: new Date() } }, "userId").lean();
    if (!session) return null;
    const user = await AdminUser.findById(session.userId, "email name").lean();
    return user ? { id: String(user._id), email: user.email, name: user.name } : null;
  } catch {
    return null;
  }
}

/** For admin pages: redirects to login when not signed in. */
export async function requireAdminPage() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
  }
}

/** For Server Actions and API routes: throws when not signed in. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) throw new UnauthorizedError();
  return admin;
}
