import { redirect } from "next/navigation";
import { getAccess } from "@/lib/access";
import { Locked } from "@/components/app/ui";
import { moduleLabels } from "@/content/plans";
export async function Gate({ module, children }: { module: string; children: (a: NonNullable<Awaited<ReturnType<typeof getAccess>>>) => React.ReactNode }) {
  const a = await getAccess(); if (!a) redirect("/login");
  if (!a.modules.has(module)) return <Locked module={moduleLabels[module]} />;
  return <>{children(a)}</>;
}
