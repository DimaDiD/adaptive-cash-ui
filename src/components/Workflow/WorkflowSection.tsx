import { Activity } from "lucide-react";
import type { WorkflowCounts } from "../../types";
import { WORKFLOW_STATES, REJECTED_STATES } from "../../constants";
import { card, sectionTitle } from "../../styles/components";
import { WorkflowNode } from "./WorkflowNode";

interface WorkflowSectionProps {
  counts: WorkflowCounts;
}

export function WorkflowSection({ counts }: WorkflowSectionProps) {
  return (
    <div style={card}>
      <div style={sectionTitle}>
        <Activity size={14} color="#22d3ee" />
        Order Lifecycle
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 4,
      }}>
        {WORKFLOW_STATES.map((status, i) => (
          <WorkflowNode
            key={status}
            status={status}
            count={counts[status] ?? 0}
            isLast={i === WORKFLOW_STATES.length - 1}
          />
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12, paddingLeft: 8 }}>
        <div style={{ fontSize: 35, color: "#475569", marginRight: 4 }}>↘</div>
        {REJECTED_STATES.map((status, i) => (
          <WorkflowNode
            key={status}
            status={status}
            count={counts[status] ?? 0}
            isLast={i === REJECTED_STATES.length - 1}
          />
        ))}
      </div>
    </div>
  );
}