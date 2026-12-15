import { NextResponse } from "next/server";
import { z } from "zod";
import { getAccess } from "@/lib/access";
import { geminiJson, AiNotConfigured } from "@/lib/ai";

const body = z.object({
  title: z.string().max(200).optional(),
  items: z.array(z.object({ account: z.string().max(200), prior: z.number(), current: z.number(), delta: z.number(), pct: z.number().nullable(), context: z.string().max(1000).optional() })).min(1).max(15),
});
const out = z.object({ commentary: z.array(z.object({ account: z.string(), explanation: z.string(), confidence: z.enum(["high", "medium", "low"]), needs_followup: z.boolean() })) });
const schema = { type: "OBJECT", properties: { commentary: { type: "ARRAY", items: { type: "OBJECT", properties: { account: { type: "STRING" }, explanation: { type: "STRING" }, confidence: { type: "STRING", enum: ["high", "medium", "low"] }, needs_followup: { type: "BOOLEAN" } }, required: ["account", "explanation", "confidence", "needs_followup"] } } }, required: ["commentary"] };

export async function POST(req: Request) {
  const a = await getAccess(); if (!a) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (!a.modules.has("flux")) return NextResponse.json({ error: "Flux analysis is not in your plan." }, { status: 403 });
  const p = body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const cost = p.data.items.length;
  if (a.remaining < cost) return NextResponse.json({ error: `Not enough AI credits (${a.remaining} left, ${cost} needed).`, code: "credits" }, { status: 402 });
  const prompt = `You are an accounting assistant drafting flux commentary for a controller.\nRules: Use ONLY the figures supplied. Never invent drivers, customers or events. If the numbers and notes do not explain the movement, say so plainly and set needs_followup=true and confidence="low". Keep each explanation to 1-2 sentences, state the direction and size of the change, and mention a driver only if the provided context supports it.\nReport: ${p.data.title ?? "Flux"}\nAccounts (JSON):\n${JSON.stringify(p.data.items)}`;
  try {
    const raw = await geminiJson<unknown>(prompt, schema);
    const parsed = out.safeParse(raw); if (!parsed.success) throw new Error("AI returned an unexpected format");
    await a.sb.from("cc_usage_events").insert({ kind: "flux_commentary", credits: cost, meta: { accounts: cost } });
    return NextResponse.json({ ...parsed.data, creditsUsed: cost, remaining: a.remaining - cost });
  } catch (e) {
    if (e instanceof AiNotConfigured) return NextResponse.json({ error: e.message, code: "not_configured" }, { status: 503 });
    return NextResponse.json({ error: "The AI request failed. No credits were used. Please try again." }, { status: 502 });
  }
}
