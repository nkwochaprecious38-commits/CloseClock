import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

const schema = z.object({
  email: z.string().email().max(200), name: z.string().max(200).optional(), company: z.string().max(200).optional(),
  message: z.string().max(4000).optional(), source: z.string().max(100).optional(),
});
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid work email." }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("cc_demo_requests").insert(parsed.data);
  if (error) return NextResponse.json({ error: "We couldn't save your request. Please try again." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
