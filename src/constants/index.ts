import { Server, Shield, Zap, FileText, Database, Wifi } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { OrderStatus, StatusConfig, IconName } from "../types";

export const ORDER_STATUSES: Record<OrderStatus, StatusConfig> = {
  Received:   { color: "#eab308", bg: "rgba(234,179,8,0.12)",   label: "Received"   },
  Validated:  { color: "#10b981", bg: "rgba(16,185,129,0.12)",  label: "Validated"  },
  Processing: { color: "#eab308", bg: "rgba(234,179,8,0.12)",   label: "Processing" },
  Confirmed:  { color: "#10b981", bg: "rgba(16,185,129,0.12)",  label: "Confirmed"  },
  Completed:  { color: "#10b981", bg: "rgba(16,185,129,0.12)",  label: "Completed"  },
  Rejected:   { color: "#f43f5e", bg: "rgba(244,63,94,0.12)",   label: "Rejected"   },
  Failed:     { color: "#f43f5e", bg: "rgba(244,63,94,0.12)",   label: "Failed"     },
};

export const HEALTH_COLORS: Record<string, string> = {
  healthy:  "#10b981",
  degraded: "#eab308",
  down:     "#f43f5e",
};

export const ICON_MAP: Record<IconName, LucideIcon> = {
  server:   Server,
  shield:   Shield,
  zap:      Zap,
  filetext: FileText,
  database: Database,
  wifi:     Wifi,
};

export const WORKFLOW_STATES: OrderStatus[] = [
  "Received", "Validated", "Processing", "Confirmed", "Completed",
];

export const REJECTED_STATES: OrderStatus[] = ["Rejected", "Failed"];