import { ORDER_STATUSES } from "../../constants";
import { statusBadge } from "../../styles/components";
import type { OrderStatus } from "../../types";

interface StatusBadgeProps {
  status: OrderStatus;
  style?: React.CSSProperties;
}

export function StatusBadge({ status, style }: StatusBadgeProps) {
  const config = ORDER_STATUSES[status];
  if (!config) return null;

  return (
    <span style={{ ...statusBadge(config.color, config.bg), ...style }}>
      {config.label}
    </span>
  );
}