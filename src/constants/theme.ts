export const colors = {
  bg:      "#0f172a",
  surface: "rgba(30,41,59,0.5)",
  border:  "rgba(148,163,184,0.08)",
  text:    { primary: "#f8fafc", secondary: "#e2e8f0", muted: "#94a3b8", dim: "#64748b", faint: "#475569" },
  accent:  { cyan: "#22d3ee", emerald: "#10b981", rose: "#f43f5e", violet: "#8b5cf6", amber: "#eab308" },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  huge: 32,
  massive: 40,
} as const;

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 10,
  xl: 14,
  full: 50,
} as const;

export const shadows = {
  sm: "0 1px 2px 0 rgba(0,0,0,0.05)",
  md: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
  lg: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
  xl: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
} as const;

export const typography = {
  fontFamily: "'DM Sans', 'Segoe UI', system-ui, -apple-system, sans-serif",
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    xxxl: 24,
    huge: 28,
    massive: 32,
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.625,
  },
  letterSpacing: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.06em",
  },
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
} as const;

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
} as const;

export const chartTooltipStyle = {
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: borderRadius.md,
  fontSize: typography.fontSize.sm,
  color: colors.text.secondary,
} as const;