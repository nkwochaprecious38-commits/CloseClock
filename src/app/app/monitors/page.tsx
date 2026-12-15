import { Gate } from "@/components/app/Gate";
import { MonitorsModule } from "@/components/app/modules/Monitors";
export default function Page() { return <Gate module="monitors">{() => <MonitorsModule />}</Gate>; }
