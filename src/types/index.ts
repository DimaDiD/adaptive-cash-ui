export type OrderStatus =
  | "Received"
  | "Validated"
  | "Processing"
  | "Confirmed"
  | "Completed"
  | "Rejected"
  | "Failed";

export type HealthStatus = "healthy" | "degraded" | "down";

export type IconName = "server" | "shield" | "zap" | "filetext" | "database" | "wifi";

// ── Entities ────────────────────────────────────────────────

export interface Order {
  id: string;
  bankClientId: number;
  clientName: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  timestamp: string;
  reason?: string | null;
}

export interface Client {
  id: number;
  name: string;
  ordersToday: number;
  volumeToday: number;
  dailyLimit: number;
  currency: string;
}

export interface HealthComponent {
  status: HealthStatus;
  latencyMs: number;
  uptimePercent: number;
  label: string;
  icon: IconName;
}

// ── UI Config ────────────────────────────────────────────────

export interface StatusConfig {
  color: string;
  bg: string;
  label: string;
}

// ── Derived / computed ───────────────────────────────────────

export type WorkflowCounts = Partial<Record<OrderStatus, number>>;

export type SortableClientKey = "id" | "name" | "ordersToday" | "volumeToday" | "dailyLimit";

export interface Kpis {
  total: number;
  accepted: number;
  rejected: number;
  volume: number;
}