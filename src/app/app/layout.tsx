import { redirect } from "next/navigation";
import { Sidebar } from "@/components/app/Sidebar";
import { supabaseServer } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = { title: "App", robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { count } = await sb.from("cc_notifications").select("id", { count: "exact", head: true }).eq("read", false);
  return (
    <div className="min-h-screen bg-[#fcfbf9] lg:flex">
      <Sidebar email={user.email ?? ""} unread={count ?? 0} />
      <main className="min-w-0 flex-1 px-4 py-8 md:px-10 md:py-10"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}
