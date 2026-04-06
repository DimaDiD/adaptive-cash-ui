import type { Order } from "../../types";
import { ORDER_STATUSES, REJECTED_STATES } from "../../constants";
import { formatCurrency, formatTime } from "../../utils";
import { StatusBadge } from "../ui";
import {
  activityItem, activityItemLatest, activityDot, activityContent,
  activityTitle, activityMeta, activityTimestamp
} from "../../styles/components";

interface ActivityFeedItemProps {
  order:    Order;
  isLatest: boolean;
}

export function ActivityFeedItem({ order, isLatest }: ActivityFeedItemProps) {
  const isNeg = REJECTED_STATES.includes(order.status);
  const amountColor = isNeg ? "#f43f5e99" : "#94a3b8";

  const statusConfig = ORDER_STATUSES[order.status];
  const dotColor = statusConfig?.color ?? "#64748b";

  return (
    <div style={isLatest ? activityItemLatest : activityItem}>
      <div
        style={{
          ...activityDot,
          background: dotColor,
          boxShadow: `0 0 8px ${dotColor}55`,
        }}
      />

      <div style={activityContent}>
        <div style={activityTitle}>
          <span>{order.clientName}</span>
          <StatusBadge status={order.status} />
        </div>

        <div style={activityMeta}>
          <span style={{ fontWeight: 600, color: amountColor }}>
            {isNeg ? "" : "+"}{formatCurrency(order.amount, order.currency)}
          </span>
          {order.reason && (
            <span style={{ color: "#f43f5e99" }}>· {order.reason}</span>
          )}
        </div>
      </div>

      <div style={activityTimestamp}>
        <div>{formatTime(order.timestamp)}</div>
        <div>{order.id}</div>
      </div>
    </div>
  );
}