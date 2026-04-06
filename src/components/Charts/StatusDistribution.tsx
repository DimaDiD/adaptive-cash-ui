import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Activity } from "lucide-react";
import type { WorkflowCounts } from "../../types";
import { ORDER_STATUSES } from "../../constants";
import { card, sectionTitle, chartContainer } from "../../styles/components";
import { chartTooltipStyle } from "../../constants/theme";

interface StatusDistributionProps {
  counts: WorkflowCounts;
}

interface ChartEntry {
  name: string;
  value: number;
  color: string;
}

function buildChartData(counts: WorkflowCounts): ChartEntry[] {
  return Object.entries(counts)
    .filter((entry): entry is [string, number] => entry[1] > 0)
    .map(([status, value]) => ({
      name:  status,
      value,
      color: ORDER_STATUSES[status as keyof typeof ORDER_STATUSES]?.color ?? "#475569",
    }));
}

export function StatusDistribution({ counts }: StatusDistributionProps) {
  const data = buildChartData(counts);

  return (
    <div style={card}>
      <div style={sectionTitle}>
        <Activity size={14} color="#22d3ee" />
        Status Distribution
      </div>

      <div style={{ ...chartContainer, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={chartTooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        justifyContent: "center",
        marginTop: 4,
      }}>
        {data.map((entry) => (
          <div key={entry.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: entry.color }} />
            <span style={{ color: "#94a3b8" }}>{entry.name}</span>
            <span style={{ color: "#64748b", fontWeight: 700 }}>{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}