import { ArrowRight } from "lucide-react";
import type { OrderStatus } from "../../types";
import { ORDER_STATUSES } from "../../constants";
import { workflowNode, workflowCount, workflowLabel, workflowArrow, workflowArrowLine, workflowArrowIcon } from "../../styles/components";

interface WorkflowNodeProps {
  status: OrderStatus;
  count: number;
  isLast: boolean;
}

export function WorkflowNode({ status, count, isLast }: WorkflowNodeProps) {
  const cfg = ORDER_STATUSES[status];

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div style={{ ...workflowNode, background: cfg.bg, border: `1.5px solid ${cfg.color}40` }}>
        <div style={{ ...workflowCount, color: cfg.color }}>
          {count}
        </div>
        <div style={{ ...workflowLabel, color: cfg.color }}>
          {status}
        </div>
      </div>

      {!isLast && (
        <div style={workflowArrow}>
          <div style={workflowArrowLine} />
          <ArrowRight size={16} color="#475569" style={workflowArrowIcon} />
        </div>
      )}
    </div>
  );
}