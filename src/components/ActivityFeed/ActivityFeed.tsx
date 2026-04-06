import { Clock } from "lucide-react";
import { useState, useMemo } from "react";
import type { Order, OrderStatus } from "../../types";
import { ORDER_STATUSES } from "../../constants";
import { card, sectionTitle, statusFilterContainer, statusFilterButton } from "../../styles/components";
import { ActivityFeedItem } from "./ActivityFeedItem";

interface ActivityFeedProps {
  orders: Order[];
}

type StatusFilter = OrderStatus | "All";

const ALL_STATUSES: StatusFilter[] = ["All", "Received", "Validated", "Processing", "Confirmed", "Completed", "Rejected", "Failed"];

export function ActivityFeed({ orders }: ActivityFeedProps) {
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("All");

  const filteredOrders = useMemo(() => {
    if (selectedStatus === "All") return orders;
    return orders.filter(order => order.status === selectedStatus);
  }, [orders, selectedStatus]);

  return (
    <div style={{ ...card, height: 520, display: "flex", flexDirection: "column" }}>
      <div style={sectionTitle}>
        <Clock size={14} color="#22d3ee" />
        Recent Activity
      </div>

      <div style={{ ...statusFilterContainer, flexWrap: "wrap" }}>
        {ALL_STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            style={statusFilterButton(selectedStatus === status)}
          >
            {status === "All" ? "All" : ORDER_STATUSES[status].label}
          </button>
        ))}
      </div>

      <div style={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}>
        {filteredOrders.map((order, idx) => (
          <ActivityFeedItem
            key={`${order.id}-${idx}`}
            order={order}
            isLatest={idx === 0}
          />
        ))}
      </div>
    </div>
  );
}