import type { Metadata } from "next";
import { LogoMark } from "@/components/ui/Logo";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-dvh place-items-center bg-ink px-4">
      <div className="w-full max-w-sm rounded-2xl border border-gold/30 bg-ivory p-8 shadow-2xl">
        <LogoMark className="mx-auto h-12 w-16" />
        <h1 className="mt-4 text-center font-display text-2xl font-extrabold">Admin Sign In</h1>
        <p className="mb-8 mt-1 text-center text-sm text-muted">Plant Physics website management</p>
        <LoginForm />
      </div>
    </div>
  );
}
