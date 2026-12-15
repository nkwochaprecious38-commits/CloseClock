import { Gate } from "@/components/app/Gate";
import { RevenueModule } from "@/components/app/modules/Revenue";
export default function Page() { return <Gate module="revenue">{() => <RevenueModule />}</Gate>; }
