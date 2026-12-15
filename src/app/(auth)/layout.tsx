import Link from "next/link";
import { Logo } from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_minmax(0,32rem)]">
      <div className="relative hidden overflow-hidden bg-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="dotgrid absolute inset-0 opacity-20 [mask-image:linear-gradient(160deg,#000,transparent_55%)]" />
        <Link href="/" className="relative"><Logo tone="light" size={30} /></Link>
        <div className="relative max-w-lg"><h2 className="hd-1">Close the books on the clock.</h2><p className="lead mt-5 text-white/90">One workspace for your checklist, reconciliations, flux analysis, cash matching and revenue schedules.</p></div>
        <p className="relative text-sm text-white/70">© {new Date().getFullYear()} CloseClock</p>
      </div>
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <Link href="/" className="mb-10 lg:hidden"><Logo size={28} /></Link>
        <div className="mx-auto w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
