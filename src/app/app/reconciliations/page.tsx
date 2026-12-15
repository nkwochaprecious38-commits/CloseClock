import { Gate } from "@/components/app/Gate";
import { ReconModule } from "@/components/app/modules/Recon";
export default function Page() { return <Gate module="reconciliations">{() => <ReconModule />}</Gate>; }
