import { useState, useEffect, useRef } from "react";
import type { Order, OrderStatus } from "../types";
import { mockOrders } from "../data/mockData";

const CLIENT_NAMES = ["PrivatBank", "Raiffeisen", "UkrSibbank", "OTP Bank", "Crédit Agricole"] as const;
const CURRENCIES   = ["UAH", "EUR", "USD", "CHF"] as const;
const STATUSES: OrderStatus[] = ["Validated", "Completed", "Processing", "Rejected", "Confirmed", "Received"];
const REASONS: Array<string | null> = ["Daily limit exceeded", "Invalid amount", null, null, null, null];

const MAX_ORDERS       = 50;
const UPDATE_INTERVAL  = 4_000;

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateOrder(index: number): Order {
  const statusIndex  = Math.floor(Math.random() * STATUSES.length);
  const clientName   = randomItem(CLIENT_NAMES);

  return {
    id:           `ORD-${String(index).padStart(3, "0")}`,
    bankClientId: CLIENT_NAMES.indexOf(clientName) + 1,
    clientName,
    amount:       Math.round(Math.random() * 400_000 + 10_000),
    currency:     randomItem(CURRENCIES),
    status:       STATUSES[statusIndex],
    reason:       REASONS[statusIndex] ?? null,
    timestamp:    new Date().toISOString(),
  };
}

// ── Hook ─────────────────────────────────────────────────────

export function useOrders(): [Order[], () => void] {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const counterRef = useRef(mockOrders.length + 1);

  useEffect(() => {
    const interval = setInterval(() => {
      const newOrder = generateOrder(counterRef.current);
      counterRef.current += 1;

      setOrders((prev) => [newOrder, ...prev].slice(0, MAX_ORDERS));
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, []); // stable — runs once, no dependency issues

  const refresh = () => {
    const newOrder = generateOrder(counterRef.current);
    counterRef.current += 1;
    setOrders((prev) => [newOrder, ...prev].slice(0, MAX_ORDERS));
  };

  return [orders, refresh];
}