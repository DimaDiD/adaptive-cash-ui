interface UtilizationBarProps {
  value: number; // 0–100
}

function getBarColor(value: number): string {
  if (value >= 90) return "#f43f5e";
  if (value >= 70) return "#eab308";
  return "#10b981";
}

export function UtilizationBar({ value }: UtilizationBarProps) {
  const color = getBarColor(value);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        flex:         1,
        height:       6,
        background:   "rgba(148,163,184,0.08)",
        borderRadius: 3,
        overflow:     "hidden",
      }}>
        <div style={{
          width:        `${value}%`,
          height:       "100%",
          background:   `linear-gradient(90deg, ${color}cc, ${color})`,
          borderRadius: 3,
          transition:   "width 0.5s ease",
        }} />
      </div>
      <span style={{
        fontSize:   12,
        fontWeight: 700,
        color,
        minWidth:   36,
        textAlign:  "right",
      }}>
        {value}%
      </span>
    </div>
  );
}