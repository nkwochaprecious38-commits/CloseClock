"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
export function Faq({ items }: { items: { q: string; a: string[] }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-[44rem] space-y-4">
      {items.map((it, i) => (
        <div key={it.q} className="rounded-main border border-ink/20 bg-white">
          <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px]" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {it.q}{open === i ? <Minus size={14} /> : <Plus size={14} />}
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden px-5 text-[14px] leading-relaxed text-ink/90">{it.a.map((p, k) => <p key={k} className={k ? "mt-4" : ""}>{p}</p>)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
