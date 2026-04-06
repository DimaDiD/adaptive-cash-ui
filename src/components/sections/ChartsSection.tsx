import { VolumeChart, StatusDistribution } from "../Charts";

interface ChartsSectionProps {
  orders: import("../../types").Order[];
  counts: import("../../types").WorkflowCounts;
}

export function ChartsSection({ orders, counts }: ChartsSectionProps) {
  return (
    <>
      <VolumeChart orders={orders} />
      <StatusDistribution counts={counts} />
    </>
  );
}