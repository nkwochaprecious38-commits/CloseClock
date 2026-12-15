"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageTitle, Panel, Spinner, useAsync, useToast } from "@/components/app/ui";
type P = { full_name: string | null; company: string | null; job_title: string | null; email: string | null };
export function SettingsForm() {
  const sb = supabaseBrowser(); const toast = useToast();
  const p = useAsync(async () => (await sb.from("cc_profiles").select("*").maybeSingle()).data as P | null, []);
  const [pw, setPw] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { error } = await sb.from("cc_profiles").upsert({ id: user.id, email: user.email, full_name: String(f.get("full_name")), company: String(f.get("company")), job_title: String(f.get("job_title")) });
    error ? toast.err(error.message) : toast.ok("Profile saved");
  }
  async function changePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return toast.err("Use at least 8 characters."); const { error } = await sb.auth.updateUser({ password: pw }); if (error) return toast.err(error.message); setPw(""); toast.ok("Password updated"); }
  if (p.loading) return <Spinner />;
  return (<>
    <PageTitle title="Settings" />{toast.node}
    <div className="grid max-w-3xl gap-6">
      <Panel title="Profile"><form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Full name</label><input name="full_name" className="input" defaultValue={p.data?.full_name ?? ""} /></div>
        <div><label className="label">Company</label><input name="company" className="input" defaultValue={p.data?.company ?? ""} /></div>
        <div><label className="label">Job title</label><input name="job_title" className="input" defaultValue={p.data?.job_title ?? ""} /></div>
        <div><label className="label">Email</label><input className="input bg-ink/5" value={p.data?.email ?? ""} readOnly /></div>
        <div className="sm:col-span-2"><button className="btn btn-dark">Save profile</button></div></form></Panel>
      <Panel title="Password"><form onSubmit={changePw} className="flex flex-wrap items-end gap-3"><div className="min-w-[14rem] flex-1"><label className="label">New password</label><input type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /></div><button className="btn btn-dark">Update</button></form></Panel>
      <Panel title="Session"><form action="/auth/signout" method="post"><button className="btn btn-outline">Sign out</button></form></Panel>
    </div></>);
}
