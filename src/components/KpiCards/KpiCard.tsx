import { TrendingUp, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  kpiCard, kpiCardBg, kpiCardHeader, kpiCardLabel, kpiCardIcon,
  kpiCardValue, kpiCardSub, kpiCardTrend
} from "../../styles/components";

interface KpiCardProps {
  label: string;
  value: string | number;
  sub:   string;
  icon:  LucideIcon;
  color: string;
  trend?: number;
}

interface TrendBadgeProps {
  trend: number;
}

function TrendBadge({ trend }: TrendBadgeProps) {
  const isPositive = trend > 0;
  const color      = isPositive ? "#10b981" : "#f43f5e";
  const Icon       = isPositive ? TrendingUp : TrendingDown;

  return (
    <span style={{ ...kpiCardTrend, color }}>
      <Icon size={12} />
      {Math.abs(trend)}%
    </span>
  );
}

export function KpiCard({ label, value, sub, icon: Icon, color, trend }: KpiCardProps) {
  return (
    <div style={kpiCard}>
      <div style={{ ...kpiCardBg, background: `radial-gradient(circle, ${color}15, transparent 70%)` }} />

      <div style={kpiCardHeader}>
        <span style={kpiCardLabel}>
          {label}
        </span>
        <div style={{ ...kpiCardIcon, background: `${color}14` }}>
          <Icon size={17} color={color} />
        </div>
      </div>

      <div style={kpiCardValue}>
        {value}
      </div>

      <div style={kpiCardSub}>
        {trend !== undefined && <TrendBadge trend={trend} />}
        {sub}
      </div>
    </div>
  );
}