import { Gate } from "@/components/app/Gate";
import { CashModule } from "@/components/app/modules/Cash";
export default function Page() { return <Gate module="cash">{() => <CashModule />}</Gate>; }
