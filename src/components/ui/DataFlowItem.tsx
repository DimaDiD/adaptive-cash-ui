import { ArrowRight } from "lucide-react";
import type { HealthComponent } from "../../types";
import { HEALTH_COLORS, ICON_MAP } from "../../constants";
import {
  dataFlowItem, dataFlowHealthDot, dataFlowIcon, dataFlowLabel,
  dataFlowLatency, dataFlowStatus
} from "../../styles/components";

interface DataFlowItemProps {
  component: HealthComponent;
  showArrow?: boolean;
}

export function DataFlowItem({ component, showArrow = true }: DataFlowItemProps) {
  const IconComp = ICON_MAP[component.icon];
  const color = HEALTH_COLORS[component.status] ?? "#475569";

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div style={{ ...dataFlowItem, border: `1px solid ${color}30` }}>
        <div style={{ ...dataFlowHealthDot, background: color, boxShadow: `0 0 6px ${color}80` }} />

        <IconComp size={20} color={color} style={dataFlowIcon} />

        <div style={dataFlowLabel}>
          {component.label}
        </div>
        <div style={dataFlowLatency}>
          {component.latencyMs}ms
        </div>
        <div style={{ ...dataFlowStatus, color }}>
          {component.status} · {component.uptimePercent}%
        </div>
      </div>

      {showArrow && (
        <div style={{ display: "flex", alignItems: "center", padding: "0 8px" }}>
          <div style={{ width: 20, height: 1.5, background: "#475569" }} />
          <ArrowRight size={16} color="#475569" style={{ marginLeft: -4, flexShrink: 0 }} />
        </div>
      )}
    </div>
  );
}