import { DataFlowSection as BaseDataFlowSection } from "../DataFlow";

interface DataFlowSectionProps {
  components: import("../../types").HealthComponent[];
}

export function DataFlowSection({ components }: DataFlowSectionProps) {
  return <BaseDataFlowSection components={components} />;
}