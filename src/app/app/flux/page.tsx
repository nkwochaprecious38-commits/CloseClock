import { Gate } from "@/components/app/Gate";
import { FluxModule } from "@/components/app/modules/Flux";
export default function Page() { return <Gate module="flux">{() => <FluxModule />}</Gate>; }
