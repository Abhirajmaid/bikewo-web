import { EnergyInfrastructurePage } from "@/components/verticals/EnergyInfrastructurePage";
import { verticalMetadata } from "@/lib/verticals";

export const metadata = verticalMetadata("energy-infrastructure");

export default function Page() {
  return <EnergyInfrastructurePage />;
}
