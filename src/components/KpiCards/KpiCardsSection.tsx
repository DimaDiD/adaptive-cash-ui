import { Activity, CheckCircle, XCircle, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Kpis } from "../../types";
import { formatCurrency } from "../../utils";
import { SharedStyles } from "../../styles/shared";
import { KpiCard } from "./KpiCard";

interface KpiCardsSectionProps {
  kpis: Kpis;
}

interface KpiCardConfig {
  label: string;
  getValue: (kpis: Kpis) => string | number;
  sub:   string;
  icon:  LucideIcon;
  color: string;
  trend: number;
}

const KPI_CARDS: KpiCardConfig[] = [
  {
    label:    "Total Orders",
    getValue: (kpis) => kpis.total,
    sub:      "processed today",
    icon:     Activity,
    color:    "#22d3ee",
    trend:    5.2,
  },
  {
    label:    "Accepted",
    getValue: (kpis) => kpis.accepted,
    sub:      "passed validation",
    icon:     CheckCircle,
    color:    "#10b981",
    trend:    3.8,
  },
  {
    label:    "Rejected",
    getValue: (kpis) => kpis.rejected,
    sub:      "needs review",
    icon:     XCircle,
    color:    "#f43f5e",
    trend:    -1.2,
  },
  {
    label:    "Daily Volume",
    getValue: (kpis) => formatCurrency(kpis.volume, "USD"),
    sub:      "across all clients",
    icon:     TrendingUp,
    color:    "#8b5cf6",
    trend:    7.1,
  },
];

export function KpiCardsSection({ kpis }: KpiCardsSectionProps) {
  return (
    <div style={SharedStyles.grid4}>
      {KPI_CARDS.map((card) => (
        <KpiCard
          key={card.label}
          label={card.label}
          value={card.getValue(kpis)}
          sub={card.sub}
          icon={card.icon}
          color={card.color}
          trend={card.trend}
        />
      ))}
    </div>
  );
}