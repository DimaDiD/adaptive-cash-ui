import { RefreshCw } from "lucide-react";
import { SharedStyles } from "../../styles/shared";

interface DashboardHeaderProps {
  onRefresh?: () => void;
}

export function DashboardHeader({ onRefresh }: DashboardHeaderProps) {
  return (
    <header style={SharedStyles.header}>
      <div style={SharedStyles.headerLeft}>
        <div style={SharedStyles.logo}>AC</div>
        <div>
          <div style={SharedStyles.headerTitle}>AdaptiveCash</div>
          <div style={SharedStyles.headerSub}>Order Processing Dashboard</div>
        </div>
      </div>

      <div style={SharedStyles.headerRight}>
        <div style={SharedStyles.liveBadge}>
          <div style={SharedStyles.liveDot} />
          LIVE
        </div>
        <button 
          style={SharedStyles.refreshBtn} 
          type="button"
          onClick={onRefresh}
        >
          <RefreshCw size={13} />
          Refresh
        </button>
      </div>
    </header>
  );
}