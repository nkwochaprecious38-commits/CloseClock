import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
export async function POST(req: Request) {
  const p = z.object({ email: z.string().email() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("cc_newsletter_subscribers").insert({ email: p.data.email.toLowerCase() });
  if (error && error.code !== "23505") return NextResponse.json({ error: "Could not subscribe right now." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
