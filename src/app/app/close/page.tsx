import { Gate } from "@/components/app/Gate";
import { CloseModule } from "@/components/app/modules/Close";
export default function Page() { return <Gate module="close">{() => <CloseModule />}</Gate>; }
