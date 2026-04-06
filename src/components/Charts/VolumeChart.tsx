import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp } from "lucide-react";
import type { Order } from "../../types";
import { REJECTED_STATES } from "../../constants";
import { card, sectionTitle, chartContainer } from "../../styles/components";
import { chartTooltipStyle } from "../../constants/theme";

interface VolumeChartProps {
  orders: Order[];
}

interface CurrencyVolume {
  currency: string;
  total: number;
}

const BAR_COLORS = ["#22d3ee", "#0ea5e9", "#10b981", "#8b5cf6", "#eab308"] as const;

function buildChartData(orders: Order[]): CurrencyVolume[] {
  const map: Record<string, number> = {};

  for (const order of orders) {
    if (!REJECTED_STATES.includes(order.status)) {
      map[order.currency] = (map[order.currency] ?? 0) + Math.abs(order.amount);
    }
  }

  return Object.entries(map)
    .map(([currency, total]) => ({ currency, total }))
    .sort((a, b) => b.total - a.total);
}

export function VolumeChart({ orders }: VolumeChartProps) {
  const data = useMemo(() => buildChartData(orders), [orders]);

  return (
    <div style={card}>
      <div style={sectionTitle}>
        <TrendingUp size={14} color="#22d3ee" />
        Volume by Currency
      </div>

      <div style={chartContainer}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <XAxis
              dataKey="currency"
              tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#475569", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => v >= 1000 ? `${v / 1000}K` : String(v)}
            />
            <Tooltip
              contentStyle={chartTooltipStyle}
              formatter={(v) => [Number(v).toLocaleString(), "Volume"]}
            />
            <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={40}>
              {data.map((_, i) => (
                <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}