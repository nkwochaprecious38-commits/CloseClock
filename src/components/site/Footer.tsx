import Link from "next/link";
import { footerCols } from "@/content/nav";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap pt-20 pb-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:px-5">
          {footerCols.map((c) => (
            <div key={c.title}>
              <h3 className="mb-5 text-[15px] font-medium">{c.title}</h3>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}><Link href={l.href} className="text-[15px] text-white/60 hover:text-white transition-colors">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-20 flex items-center gap-[2.2vw] lg:px-5" aria-label="CloseClock">
          <svg viewBox="0 0 100 100" className="w-[11.5vw] max-w-[9.5rem] shrink-0 md:w-[10vw]" aria-hidden>
            <rect width="100" height="100" rx="24" fill="#0b1250" />
            <path d="M68 34.5A27 27 0 1 0 68 69.5" fill="none" stroke="#fff" strokeWidth="9.5" strokeLinecap="round" />
            <path d="M43 55l5.5 8L71 33" fill="none" stroke="#7036ff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans font-bold leading-none tracking-tighter" style={{ fontSize: "min(11vw, 9.5rem)" }}>
            Close<span className="text-brand">Clock</span>
          </span>
        </div>
        <div className="mt-12 flex flex-col gap-3 text-sm text-white/60 md:flex-row md:items-center md:justify-between lg:px-5">
          <span>© {new Date().getFullYear()} CloseClock. All Rights Reserved.</span>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/legal/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/legal/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
