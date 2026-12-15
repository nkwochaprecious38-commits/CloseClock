"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, ListChecks, Scale, TrendingUp, Radar, Landmark, CalendarRange, Bell, Settings, CreditCard, Gauge, Menu, X, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";

const groups = [
  { title: "Overview", items: [{ href: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true }, { href: "/app/notifications", label: "Notifications", icon: Bell }] },
  { title: "Close", items: [{ href: "/app/close", label: "Close checklist", icon: ListChecks }, { href: "/app/reconciliations", label: "Reconciliations", icon: Scale }, { href: "/app/flux", label: "Flux analysis", icon: TrendingUp }, { href: "/app/monitors", label: "Transaction monitors", icon: Radar }] },
  { title: "Cash & revenue", items: [{ href: "/app/cash", label: "Cash matching", icon: Landmark }, { href: "/app/revenue", label: "Revenue schedules", icon: CalendarRange }] },
  { title: "Account", items: [{ href: "/app/usage", label: "Usage & credits", icon: Gauge }, { href: "/app/billing", label: "Billing", icon: CreditCard }, { href: "/app/settings", label: "Settings", icon: Settings }] },
];

export function Sidebar({ email, unread }: { email: string; unread: number }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const nav = (
    <nav className="flex h-full flex-col overflow-y-auto p-4" aria-label="App">
      <Link href="/app" className="mb-6 px-2"><Logo size={26} /></Link>
      {groups.map((g) => (
        <div key={g.title} className="mb-5">
          <div className="mb-1.5 px-2 text-[11px] uppercase tracking-wide text-ink/40">{g.title}</div>
          {g.items.map((i) => {
            const active = i.exact ? path === i.href : path.startsWith(i.href);
            return (
              <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className={`mb-0.5 flex items-center gap-2.5 rounded px-2 py-2 text-sm ${active ? "bg-white font-medium shadow-sm" : "text-ink/70 hover:bg-white/60"}`}>
                <i.icon size={16} className={active ? "text-brand" : ""} />{i.label}
                {i.label === "Notifications" && unread > 0 && <span className="ml-auto rounded-full bg-brand px-1.5 text-[10px] text-white">{unread}</span>}
              </Link>
            );
          })}
        </div>
      ))}
      <div className="mt-auto border-t border-ink/10 pt-4">
        <div className="truncate px-2 text-xs text-ink/50">{email}</div>
        <form action="/auth/signout" method="post"><button className="mt-2 flex w-full items-center gap-2.5 rounded px-2 py-2 text-sm text-ink/70 hover:bg-white/60"><LogOut size={16} />Sign out</button></form>
      </div>
    </nav>
  );
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-ink/10 bg-cream lg:block"><div className="sticky top-0 h-screen">{nav}</div></aside>
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-ink/10 bg-cream px-4 lg:hidden">
        <Link href="/app"><Logo size={24} /></Link>
        <button aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="fixed inset-x-0 bottom-0 top-14 z-40 bg-cream lg:hidden">{nav}</div>}
    </>
  );
}
