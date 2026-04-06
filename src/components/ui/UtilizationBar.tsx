import { utilizationBar, utilizationFill } from "../../styles/components";

interface UtilizationBarProps {
  value: number; // 0-100
  color?: string;
  style?: React.CSSProperties;
}

export function UtilizationBar({ value, color = "#10b981", style }: UtilizationBarProps) {
  return (
    <div style={{ ...utilizationBar, ...style }}>
      <div style={utilizationFill(color, Math.min(100, Math.max(0, value)))} />
    </div>
  );
}