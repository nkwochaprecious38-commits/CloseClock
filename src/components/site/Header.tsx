"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { productMenu, learningMenu, partnersMenu, companyMenu } from "@/content/nav";

type Open = null | "products" | "learning" | "partners" | "company";

function Badge({ text }: { text: string }) {
  return <span className="ml-2 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-medium uppercase text-white">{text}</span>;
}

export function Header({ signedIn = false }: { signedIn?: boolean }) {
  const path = usePathname();
  const purple = path === "/";
  const [open, setOpen] = useState<Open>(null);
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);

  const bar = purple ? "bg-brand text-white" : "bg-white text-ink border-b border-ink/10";
  const item = "flex items-center gap-1 px-3 py-2 text-[15px] rounded hover:opacity-70";
  const hover = (k: Open) => ({ onMouseEnter: () => setOpen(k), onMouseLeave: () => setOpen(null) });

  return (
    <header className={`sticky top-0 z-50 ${bar}`} onMouseLeave={() => setOpen(null)}>
      <div className="mx-auto flex h-14 max-w-[100rem] items-center justify-between px-4 md:px-5">
        <Link href="/" aria-label="CloseClock home" className="flex items-center"><Logo tone={purple ? "light" : "dark"} size={26} /></Link>

        <nav className="hidden lg:flex items-center" aria-label="Main">
          <div {...hover("products")}><button className={item} aria-expanded={open === "products"}>Products</button></div>
          <Link href="/customer-stories" className={item}>Customers</Link>
          <Link href="/pricing" className={item}>Pricing</Link>
          <div {...hover("learning")}><button className={item} aria-expanded={open === "learning"}>Learning Center</button></div>
          <div {...hover("partners")}><button className={item}>Partners</button></div>
          <div {...hover("company")}><button className={item}>Company</button></div>
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {signedIn ? (
            <Link href="/app" className="px-3 text-[15px] hover:opacity-70">Open app</Link>
          ) : (
            <Link href="/login" className="px-3 text-[15px] hover:opacity-70">Sign in</Link>
          )}
          <Link href="/schedule-demo" className="btn btn-dark h-9 text-[15px]">Schedule a demo</Link>
        </div>

        <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
      </div>

      {/* Desktop mega panels */}
      {open && (
        <div className="absolute left-0 right-0 top-14 hidden lg:block text-ink" onMouseEnter={() => setOpen(open)} onMouseLeave={() => setOpen(null)}>
          <div className="mx-auto max-w-[100rem] px-5 pb-6">
            <div className="rounded-main border border-ink/10 bg-white p-6 shadow-[0_20px_60px_rgba(8,7,7,.12)] fade-up" style={{ animationDuration: ".25s" }}>
              {open === "products" && (
                <div className="grid grid-cols-6 gap-6">
                  {productMenu.map((g) => (
                    <div key={g.title}>
                      <div className="mb-3 text-xs uppercase tracking-wide text-ink/50">{g.title}</div>
                      <ul className="space-y-2.5">
                        {g.links.map((l) => (
                          <li key={l.href}><Link href={l.href} className="text-[15px] hover:text-brand">{l.label}{l.badge && <Badge text={l.badge} />}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {open === "learning" && (
                <div className="grid grid-cols-3 gap-10">
                  <div>
                    <div className="mb-3 text-xs uppercase tracking-wide text-ink/50">Content Type</div>
                    <ul className="space-y-2.5">{learningMenu.types.map((l) => <li key={l.label}><Link href={l.href} className="text-[15px] hover:text-brand">{l.label}</Link></li>)}</ul>
                  </div>
                  <div>
                    <div className="mb-3 text-xs uppercase tracking-wide text-ink/50">Popular Topics</div>
                    <ul className="space-y-2.5">{learningMenu.topics.map((l) => <li key={l.label}><Link href={l.href} className="text-[15px] hover:text-brand">{l.label}</Link></li>)}</ul>
                  </div>
                  <div>
                    <div className="mb-3 text-xs uppercase tracking-wide text-ink/50">Featured</div>
                    <ul className="space-y-3">{learningMenu.featured.map((l) => (
                      <li key={l.label}><Link href={l.href} className="block hover:text-brand"><span className="block text-xs text-ink/50">{l.kind}</span><span className="text-[15px]">{l.label}</span>{l.badge && <Badge text={l.badge} />}</Link></li>
                    ))}</ul>
                  </div>
                </div>
              )}
              {open === "partners" && <ul className="grid grid-cols-3 gap-4">{partnersMenu.map((l) => <li key={l.label}><Link href={l.href} className="text-[15px] hover:text-brand">{l.label}</Link></li>)}</ul>}
              {open === "company" && <ul className="grid grid-cols-3 gap-4">{companyMenu.map((l) => <li key={l.label}><Link href={l.href} className="text-[15px] hover:text-brand">{l.label}</Link></li>)}</ul>}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobile && (
        <div className="lg:hidden fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-white text-ink px-4 py-4">
          {[
            { k: "Products", body: productMenu.flatMap((g) => g.links) },
            { k: "Learning Center", body: [...learningMenu.types, ...learningMenu.featured] },
            { k: "Partners", body: partnersMenu },
            { k: "Company", body: companyMenu },
          ].map((s) => (
            <div key={s.k} className="border-b border-ink/10">
              <button className="flex w-full items-center justify-between py-4 text-lg" onClick={() => setAcc(acc === s.k ? null : s.k)}>{s.k}<ChevronDown className={`transition ${acc === s.k ? "rotate-180" : ""}`} size={18} /></button>
              {acc === s.k && <ul className="pb-3 space-y-3 pl-2">{s.body.map((l) => <li key={l.href + l.label}><Link href={l.href} className="text-[15px] text-ink/80">{l.label}</Link></li>)}</ul>}
            </div>
          ))}
          <Link href="/customer-stories" className="block border-b border-ink/10 py-4 text-lg">Customers</Link>
          <Link href="/pricing" className="block border-b border-ink/10 py-4 text-lg">Pricing</Link>
          <div className="mt-6 grid gap-3">
            <Link href={signedIn ? "/app" : "/login"} className="btn btn-outline btn-lg">{signedIn ? "Open app" : "Sign in"}</Link>
            <Link href="/schedule-demo" className="btn btn-dark btn-lg">Schedule a demo <ArrowRight size={16} /></Link>
          </div>
        </div>
      )}
    </header>
  );
}
