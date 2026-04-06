import type { Order, Client, HealthComponent } from "../types";

export const mockOrders: Order[] = [
  { id: "ORD-001", bankClientId: 1, clientName: "PrivatBank",      amount: 150000,  currency: "UAH", status: "Validated",  timestamp: "2024-06-15T09:30:00Z" },
  { id: "ORD-002", bankClientId: 2, clientName: "Raiffeisen",      amount: 75000,   currency: "EUR", status: "Validated",  timestamp: "2024-06-15T09:31:00Z" },
  { id: "ORD-003", bankClientId: 1, clientName: "PrivatBank",      amount: 500000,  currency: "UAH", status: "Rejected",   reason: "Daily limit exceeded", timestamp: "2024-06-15T09:32:00Z" },
  { id: "ORD-004", bankClientId: 3, clientName: "UkrSibbank",      amount: 200000,  currency: "USD", status: "Processing", timestamp: "2024-06-15T09:33:00Z" },
  { id: "ORD-005", bankClientId: 4, clientName: "OTP Bank",        amount: -5000,   currency: "EUR", status: "Rejected",   reason: "Invalid amount", timestamp: "2024-06-15T09:34:00Z" },
  { id: "ORD-006", bankClientId: 2, clientName: "Raiffeisen",      amount: 120000,  currency: "EUR", status: "Completed",  timestamp: "2024-06-15T09:35:00Z" },
  { id: "ORD-007", bankClientId: 5, clientName: "Crédit Agricole", amount: 300000,  currency: "CHF", status: "Confirmed",  timestamp: "2024-06-15T09:36:00Z" },
  { id: "ORD-008", bankClientId: 1, clientName: "PrivatBank",      amount: 50000,   currency: "USD", status: "Validated",  timestamp: "2024-06-15T09:37:00Z" },
  { id: "ORD-009", bankClientId: 3, clientName: "UkrSibbank",      amount: 85000,   currency: "USD", status: "Received",   timestamp: "2024-06-15T09:38:00Z" },
  { id: "ORD-010", bankClientId: 5, clientName: "Crédit Agricole", amount: 420000,  currency: "CHF", status: "Failed",     reason: "Gateway timeout", timestamp: "2024-06-15T09:39:00Z" },
  { id: "ORD-011", bankClientId: 4, clientName: "OTP Bank",        amount: 60000,   currency: "EUR", status: "Completed",  timestamp: "2024-06-15T09:40:00Z" },
  { id: "ORD-012", bankClientId: 2, clientName: "Raiffeisen",      amount: 95000,   currency: "EUR", status: "Processing", timestamp: "2024-06-15T09:41:00Z" },
];

export const mockClients: Client[] = [
  { id: 1, name: "PrivatBank",      ordersToday: 45, volumeToday: 3_200_000, dailyLimit: 5_000_000, currency: "UAH" },
  { id: 2, name: "Raiffeisen",      ordersToday: 23, volumeToday: 890_000,   dailyLimit: 1_000_000, currency: "EUR" },
  { id: 3, name: "UkrSibbank",      ordersToday: 12, volumeToday: 450_000,   dailyLimit: 500_000,   currency: "USD" },
  { id: 4, name: "OTP Bank",        ordersToday: 8,  volumeToday: 120_000,   dailyLimit: 500_000,   currency: "EUR" },
  { id: 5, name: "Crédit Agricole", ordersToday: 15, volumeToday: 780_000,   dailyLimit: 1_000_000, currency: "CHF" },
];

export const systemHealth: Record<string, HealthComponent> = {
  apiGateway:        { status: "healthy",  latencyMs: 12,  uptimePercent: 99.98, label: "API Gateway",    icon: "server"   },
  validationService: { status: "healthy",  latencyMs: 3,   uptimePercent: 99.99, label: "Validation",     icon: "shield"   },
  orderProcessor:    { status: "healthy",  latencyMs: 45,  uptimePercent: 99.95, label: "Order Processor", icon: "zap"      },
  auditTrailService: { status: "healthy",  latencyMs: 8,   uptimePercent: 99.99, label: "Audit Trail",    icon: "filetext" },
  database:          { status: "healthy",  latencyMs: 5,   uptimePercent: 99.97, label: "Database",        icon: "database" },
  cache:             { status: "degraded", latencyMs: 120, uptimePercent: 98.50, label: "Cache",           icon: "wifi"     },
};