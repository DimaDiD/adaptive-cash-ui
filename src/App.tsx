import { useMemo } from "react";
import { ActivityFeedSection }                from "./components/sections";
import { VolumeChart, StatusDistribution } from "./components/Charts";
import { ClientActivitySection }             from "./components/sections";
import { DataFlowSection }                  from "./components/sections";
import { KpiCardsSection }                 from "./components/sections";
import { DashboardHeader }                 from "./components/layout";
import { WorkflowSection }                    from "./components/sections";
import { mockClients, systemHealth }       from "./data/mockData";
import { useOrders }                       from "./hooks/useOrders";
import { computeKpis, computeWorkflowCounts } from "./utils";
import { SharedStyles }                    from "./styles/shared";

const healthComponents = Object.values(systemHealth);

export default function App() {
  const [orders, refreshOrders] = useOrders();

  const kpis           = useMemo(() => computeKpis(orders), [orders]);
  const workflowCounts = useMemo(() => computeWorkflowCounts(orders), [orders]);

  return (
    <div style={SharedStyles.root}>
      <DashboardHeader onRefresh={refreshOrders} />

      <main style={SharedStyles.main}>
        <KpiCardsSection kpis={kpis} />

        <WorkflowSection counts={workflowCounts} />

        <DataFlowSection components={healthComponents} />

        <div style={SharedStyles.grid2}>
          <VolumeChart orders={orders} />
          <StatusDistribution counts={workflowCounts} />
        </div>

        <div style={SharedStyles.grid2Asym}>
          <ClientActivitySection clients={mockClients} />
          <ActivityFeedSection orders={orders.slice(0, 15)} />
        </div>
      </main>
    </div>
  );
}