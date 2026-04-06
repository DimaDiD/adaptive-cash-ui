import { useState, useMemo } from "react";
import { FileText } from "lucide-react";
import type { Client, SortableClientKey } from "../../types";
import { formatCurrency, getUtilization } from "../../utils";
import { card, sectionTitle, table, tableHeader, tableCell, tableCellRight, tableCellMono, filterContainer, filterInput, filterLabel } from "../../styles/components";
import { UtilizationBar, SortIcon } from "../ui";


interface ClientActivityTableProps {
  clients: Client[];
}

type SortDirection = "asc" | "desc" | null;

interface ColDef {
  key:     SortableClientKey | "utilization";
  label:   string;
  align:   "left" | "right" | "center";
  sortable: boolean;
}

const COLUMNS: ColDef[] = [
  { key: "id",          label: "Client ID",    align: "left",  sortable: true  },
  { key: "name",        label: "Client Name",  align: "left",  sortable: true  },
  { key: "ordersToday", label: "Orders",       align: "right", sortable: true  },
  { key: "volumeToday", label: "Volume Today", align: "right", sortable: true  },
  { key: "dailyLimit",  label: "Daily Limit",  align: "right", sortable: true  },
  { key: "utilization", label: "Utilization",  align: "left",  sortable: false },
];

function sortClients(
  clients: Client[],
  key: SortableClientKey,
  dir: SortDirection,
): Client[] {
  return [...clients].sort((a, b) => {
    const av = a[key];
    const bv = b[key];

    if (typeof av === "string" && typeof bv === "string") {
      return dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    }
    return dir === "asc" ? Number(av) - Number(bv) : Number(bv) - Number(av);
  });
}

function getUtilizationColor(value: number) {
  if (value >= 90) return "#f43f5e";
  if (value > 70) return "#f59e0b";
  return "#22c55e";
}

export function ClientActivityTable({ clients }: ClientActivityTableProps) {
  const [sortKey, setSortKey] = useState<SortableClientKey>("volumeToday");
  const [sortDir, setSortDir] = useState<SortDirection>("desc");
  const [filterText, setFilterText] = useState("");

  const filteredClients = useMemo(() => {
    if (!filterText.trim()) return clients;

    const searchTerm = filterText.toLowerCase();
    return clients.filter(client =>
      client.id.toString().toLowerCase().includes(searchTerm) ||
      client.name.toLowerCase().includes(searchTerm) ||
      client.ordersToday.toString().includes(searchTerm) ||
      formatCurrency(client.volumeToday, client.currency).toLowerCase().includes(searchTerm) ||
      formatCurrency(client.dailyLimit, client.currency).toLowerCase().includes(searchTerm)
    );
  }, [clients, filterText]);

  const sorted = useMemo(
    () => sortKey && sortDir ? sortClients(filteredClients, sortKey, sortDir) : filteredClients,
    [filteredClients, sortKey, sortDir],
  );

  const handleSort = (key: SortableClientKey) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("desc");
    } else {
      setSortDir((d) => (d === "desc" ? "asc" : d === "asc" ? null : "desc"));
    }
  };

  return (
    <div style={card}>
      <div style={sectionTitle}>
        <FileText size={14} color="#22d3ee" />
        Client Activity
      </div>

      <div style={filterContainer}>
        <span style={filterLabel}>Filter:</span>
        <input
          type="text"
          placeholder="Search clients, orders, volume..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          style={filterInput}
        />
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={table}>
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key as SortableClientKey)}
                  style={tableHeader}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    {col.label}
                    {col.sortable && (
                      <SortIcon
                        active={sortKey === col.key}
                        direction={sortKey === col.key ? sortDir : null}
                      />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sorted.map((client) => (
              <tr key={client.id} style={{ borderBottom: "1px solid rgba(148,163,184,0.04)" }}>
                <td style={tableCellMono}>
                  #{client.id}
                </td>
                <td style={{ ...tableCell, fontWeight: 600, color: "#e2e8f0" }}>
                  {client.name}
                </td>
                <td style={tableCellRight}>
                  {client.ordersToday}
                </td>
                <td style={{ ...tableCellRight, fontWeight: 600 }}>
                  {formatCurrency(client.volumeToday, client.currency)}
                </td>
                <td style={tableCellRight}>
                  {formatCurrency(client.dailyLimit, client.currency)}
                </td>
                <td style={tableCell}>
                  {(() => {
                    const utilization = getUtilization(client.volumeToday, client.dailyLimit);
                    const color = getUtilizationColor(utilization);
                    return (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
                        <UtilizationBar value={utilization} color={color} style={{ minWidth: 120 }} />
                        <span style={{ minWidth: 40, textAlign: "right", fontWeight: 700, color }}>
                          {utilization}%
                        </span>
                      </div>
                    );
                  })()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}