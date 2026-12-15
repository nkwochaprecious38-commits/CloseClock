"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [info, setInfo] = useState(""); const [busy, setBusy] = useState(false);
  const plan = sp.get("plan"); const next = sp.get("next") || (plan ? `/app/billing?plan=${plan}` : "/app");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setInfo(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") || ""); const password = String(f.get("password") || "");
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || ""), company: String(f.get("company") || "") }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); } else setInfo("Check your email to confirm your account, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setInfo("If that email exists, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setInfo("Password updated. Redirecting…"); setTimeout(() => router.replace("/app"), 800);
      }
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const title = { login: "Sign in", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" }[mode];
  return (
    <>
      <h1 className="font-display text-4xl font-light uppercase">{title}</h1>
      {mode === "signup" && plan && <p className="mt-2 text-sm text-brand">You'll complete checkout for the selected plan after signing up.</p>}
      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === "signup" && (<><div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" /></div><div><label className="label" htmlFor="company">Company</label><input id="company" name="company" required className="input" autoComplete="organization" /></div></>)}
        {mode !== "reset" && <div><label className="label" htmlFor="email">Work email</label><input id="email" type="email" name="email" required className="input" autoComplete="email" /></div>}
        {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" type="password" name="password" required minLength={mode === "login" ? 1 : 8} className="input" autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
        {err && <p role="alert" className="rounded bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
        {info && <p role="status" className="rounded bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{info}</p>}
        <button disabled={busy} className="btn btn-dark btn-lg w-full">{busy ? "Please wait…" : { login: "Sign in", signup: "Create account", forgot: "Send reset link", reset: "Update password" }[mode]}</button>
      </form>
      <div className="mt-6 space-y-2 text-sm text-ink/70">
        {mode === "login" && (<><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="underline" href={`/signup${plan ? `?plan=${plan}` : ""}`}>Create an account</Link></p></>)}
        {mode === "signup" && <p>Already have an account? <Link className="underline" href="/login">Sign in</Link></p>}
        {mode === "forgot" && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
      </div>
    </>
  );
}
