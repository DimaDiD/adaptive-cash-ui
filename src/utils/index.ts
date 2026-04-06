
import type { Order, WorkflowCounts, Kpis, OrderStatus } from "../types";
import { REJECTED_STATES } from "../constants";

const isRejected = (status: OrderStatus): boolean =>
  REJECTED_STATES.includes(status);

export function computeKpis(orders: Order[]): Kpis {
  const accepted = orders.filter((o) => !isRejected(o.status));
  const rejected = orders.filter((o) => isRejected(o.status));

  return {
    total:    orders.length,
    accepted: accepted.length,
    rejected: rejected.length,
    volume:   accepted.reduce((sum, o) => sum + Math.abs(o.amount), 0),
  };
}

export function computeWorkflowCounts(orders: Order[]): WorkflowCounts {
  return orders.reduce<WorkflowCounts>((acc, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1;
    return acc;
  }, {});
}

export function getUtilization(volume: number, limit: number): number {
  if (limit === 0) return 0;
  return Math.min(100, Math.round((volume / limit) * 100));
}

// ── Formatters ───────────────────────────────────────────────

const CURRENCY_SYMBOLS: Record<string, string> = {
  UAH: "₴",
  EUR: "€",
  USD: "$",
  CHF: "CHF ",
  GBP: "£",
  PLN: "zł",
};

export function formatCurrency(amount: number, currency: string): string {
  const prefix = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  const abs = Math.abs(amount);

  if (abs >= 1_000_000) return `${prefix}${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000)     return `${prefix}${(amount / 1_000).toFixed(0)}K`;
  return `${prefix}${amount.toLocaleString()}`;
}

export function formatTime(isoStr: string): string {
  return new Date(isoStr).toLocaleTimeString("en-GB", {
    hour:   "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}