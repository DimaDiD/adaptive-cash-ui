import { Zap } from "lucide-react";
import type { HealthComponent } from "../../types";
import { card, sectionTitle } from "../../styles/components";
import { DataFlowItem } from "../ui";

interface DataFlowSectionProps {
  components: HealthComponent[];
}

export function DataFlowSection({ components }: DataFlowSectionProps) {
  return (
    <div style={card}>
      <div style={sectionTitle}>
        <Zap size={14} color="#22d3ee" />
        System Data Flow
      </div>

      <div style={{ display: "flex", alignItems: "stretch", flexWrap: "wrap", gap: 0 }}>
        {components.map((component, i) => (
          <DataFlowItem
            key={component.label}
            component={component}
            showArrow={i < components.length - 1}
          />
        ))}
      </div>
    </div>
  );
}