import type { CSSProperties } from "react";
import { colors, spacing, borderRadius, typography, zIndex } from "../constants/theme";

// ── Base Component Styles ──────────────────────────────────────

export const card: CSSProperties = {
  background: colors.surface,
  border: `1px solid ${colors.border}`,
  borderRadius: borderRadius.lg,
  padding: spacing.xxl,
  backdropFilter: "blur(12px)",
};

export const sectionTitle: CSSProperties = {
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.bold,
  color: colors.text.muted,
  textTransform: "uppercase",
  letterSpacing: typography.letterSpacing.wide,
  marginBottom: spacing.lg,
  display: "flex",
  alignItems: "center",
  gap: spacing.sm,
};

// ── Layout Styles ─────────────────────────────────────────────

export const root: CSSProperties = {
  minHeight: "100vh",
  background: colors.bg,
  color: colors.text.secondary,
  fontFamily: typography.fontFamily,
  fontSize: typography.fontSize.md,
  lineHeight: typography.lineHeight.normal,
  padding: `0 0 ${spacing.massive}px`,
};

export const header: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: `${spacing.xxl}px ${spacing.xxxl}px`,
  borderBottom: `1px solid ${colors.border}`,
  background: "rgba(15,23,42,0.95)",
  backdropFilter: "blur(12px)",
  position: "sticky",
  top: 0,
  zIndex: zIndex.sticky,
};

export const headerLeft: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.lg,
};

export const logo: CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: borderRadius.lg,
  background: `linear-gradient(135deg, ${colors.accent.cyan} 0%, #0ea5e9 100%)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: typography.fontWeight.extrabold,
  fontSize: typography.fontSize.xl,
  color: colors.bg,
  flexShrink: 0,
};

export const headerTitle: CSSProperties = {
  fontSize: typography.fontSize.xl,
  fontWeight: typography.fontWeight.bold,
  color: colors.text.primary,
  letterSpacing: typography.letterSpacing.tight,
};

export const headerSub: CSSProperties = {
  fontSize: typography.fontSize.sm,
  color: colors.text.dim,
  marginTop: spacing.xs,
};

export const headerRight: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.lg,
};

export const liveBadge: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.sm,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.semibold,
  color: colors.accent.emerald,
  padding: `${spacing.xs}px ${spacing.lg}px`,
  borderRadius: borderRadius.full,
  background: `rgba(16,185,129,0.1)`,
  border: `1px solid rgba(16,185,129,0.2)`,
};

export const liveDot: CSSProperties = {
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: colors.accent.emerald,
  animation: "pulse 2s ease-in-out infinite",
};

export const refreshBtn: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.sm,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.medium,
  color: colors.text.muted,
  background: `rgba(148,163,184,0.06)`,
  border: `1px solid rgba(148,163,184,0.1)`,
  borderRadius: borderRadius.md,
  padding: `${spacing.sm}px ${spacing.lg}px`,
  cursor: "pointer",
  fontFamily: "inherit",
};

export const main: CSSProperties = {
  maxWidth: 1400,
  margin: "0 auto",
  padding: `${spacing.xxl}px ${spacing.xxxl}px`,
  display: "flex",
  flexDirection: "column",
  gap: spacing.xxl,
};

// ── Grid Styles ───────────────────────────────────────────────

export const grid4: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: spacing.lg,
};

export const grid2: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: spacing.lg,
};

export const grid2Asym: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "0.7fr 0.3fr",
  gap: spacing.lg,
};

// ── Status & Badge Styles ─────────────────────────────────────

export const statusBadge = (color: string, bg: string): CSSProperties => ({
  fontSize: typography.fontSize.xs,
  fontWeight: typography.fontWeight.semibold,
  color,
  background: bg,
  padding: `${spacing.xs}px ${spacing.sm}px`,
  borderRadius: borderRadius.sm,
});

export const utilizationBar: CSSProperties = {
  flex: 1,
  height: 6,
  background: colors.border,
  borderRadius: borderRadius.sm,
  overflow: "hidden",
};

export const utilizationFill = (color: string, value: number): CSSProperties => ({
  width: `${value}%`,
  height: "100%",
  background: `linear-gradient(90deg, ${color}cc, ${color})`,
  borderRadius: borderRadius.sm,
  transition: "width 0.5s ease",
});

// ── Table Styles ──────────────────────────────────────────────

export const table: CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
};

export const tableHeader: CSSProperties = {
  padding: `${spacing.sm}px ${spacing.lg}px`,
  textAlign: "left",
  fontSize: typography.fontSize.xs,
  fontWeight: typography.fontWeight.bold,
  color: colors.text.muted,
  textTransform: "uppercase",
  letterSpacing: typography.letterSpacing.wide,
  borderBottom: `1px solid ${colors.border}`,
  cursor: "pointer",
  userSelect: "none",
  whiteSpace: "nowrap",
};

export const tableCell: CSSProperties = {
  padding: `${spacing.md}px ${spacing.lg}px`,
  fontSize: typography.fontSize.sm,
  color: colors.text.secondary,
  borderBottom: `1px solid rgba(148,163,184,0.04)`,
};

export const tableCellRight: CSSProperties = {
  ...tableCell,
  textAlign: "right",
};

export const tableCellCenter: CSSProperties = {
  ...tableCell,
  textAlign: "center",
};

export const tableCellMono: CSSProperties = {
  ...tableCell,
  fontFamily: "monospace",
};

// ── Activity Feed Styles ──────────────────────────────────────

export const activityItem: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.lg,
  padding: `${spacing.md}px ${spacing.lg}px`,
  borderRadius: borderRadius.md,
  background: "transparent",
  borderLeft: "2px solid transparent",
};

export const activityItemLatest: CSSProperties = {
  ...activityItem,
  background: `rgba(34,211,238,0.03)`,
  borderLeft: `2px solid ${colors.accent.cyan}40`,
};

export const activityDot: CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  flexShrink: 0,
  boxShadow: `0 0 4px currentColor 60%`,
};

export const activityContent: CSSProperties = {
  flex: 1,
  minWidth: 0,
};

export const activityTitle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: spacing.sm,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.semibold,
  color: colors.text.primary,
};

export const activityMeta: CSSProperties = {
  fontSize: typography.fontSize.sm,
  color: colors.text.dim,
  marginTop: spacing.xs,
  display: "flex",
  gap: spacing.sm,
};

export const activityTimestamp: CSSProperties = {
  fontSize: typography.fontSize.xs,
  color: colors.text.faint,
  whiteSpace: "nowrap",
  textAlign: "right",
};

// ── KPI Card Styles ───────────────────────────────────────────

export const kpiCard: CSSProperties = {
  ...card,
  display: "flex",
  flexDirection: "column",
  gap: spacing.md,
  position: "relative",
  overflow: "hidden",
};

export const kpiCardBg: CSSProperties = {
  position: "absolute",
  top: 0,
  right: 0,
  width: 80,
  height: 80,
  borderRadius: "50%",
  background: "radial-gradient(circle, currentColor 15, transparent 70%)",
};

export const kpiCardHeader: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

export const kpiCardLabel: CSSProperties = {
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.semibold,
  color: colors.text.dim,
  textTransform: "uppercase",
  letterSpacing: typography.letterSpacing.wide,
};

export const kpiCardIcon: CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: borderRadius.lg,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const kpiCardValue: CSSProperties = {
  fontSize: typography.fontSize.xxxl,
  fontWeight: typography.fontWeight.extrabold,
  color: colors.text.primary,
  letterSpacing: typography.letterSpacing.tight,
  lineHeight: typography.lineHeight.tight,
};

export const kpiCardSub: CSSProperties = {
  fontSize: typography.fontSize.sm,
  color: colors.text.dim,
  display: "flex",
  alignItems: "center",
  gap: spacing.sm,
};

export const kpiCardTrend: CSSProperties = {
  color: "currentColor",
  fontWeight: typography.fontWeight.semibold,
  display: "inline-flex",
  alignItems: "center",
  gap: spacing.xs,
};

// ── Workflow Styles ───────────────────────────────────────────

export const workflowNode: CSSProperties = {
  background: "currentColor",
  border: `1.5px solid currentColor 40`,
  borderRadius: borderRadius.lg,
  padding: `${spacing.md}px ${spacing.lg}px`,
  textAlign: "center",
  minWidth: 90,
};

export const workflowCount: CSSProperties = {
  fontSize: typography.fontSize.xxl,
  fontWeight: typography.fontWeight.extrabold,
  color: "currentColor",
  lineHeight: typography.lineHeight.tight,
};

export const workflowLabel: CSSProperties = {
  fontSize: typography.fontSize.xs,
  fontWeight: typography.fontWeight.semibold,
  color: "currentColor",
  marginTop: spacing.sm,
  opacity: 0.85,
};

export const workflowArrow: CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: `0 ${spacing.sm}px`,
};

export const workflowArrowLine: CSSProperties = {
  width: 20,
  height: 1.5,
  background: `linear-gradient(90deg, ${colors.text.faint}, ${colors.text.faint}, ${colors.text.faint})`,
};

export const workflowArrowIcon: CSSProperties = {
  marginLeft: -4,
  flexShrink: 0,
};

// ── Data Flow Styles ──────────────────────────────────────────

export const dataFlowItem: CSSProperties = {
  background: `rgba(15,23,42,0.7)`,
  border: `1px solid currentColor 30`,
  borderRadius: borderRadius.lg,
  padding: `${spacing.lg}px ${spacing.lg}px`,
  textAlign: "center",
  minWidth: 100,
  position: "relative",
};

export const dataFlowHealthDot: CSSProperties = {
  position: "absolute",
  top: spacing.sm,
  right: spacing.sm,
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: "currentColor",
  boxShadow: `0 0 6px currentColor 80`,
};

export const dataFlowIcon: CSSProperties = {
  marginBottom: spacing.sm,
};

export const dataFlowLabel: CSSProperties = {
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.bold,
  color: colors.text.primary,
};

export const dataFlowLatency: CSSProperties = {
  fontSize: typography.fontSize.xs,
  color: colors.text.dim,
  marginTop: spacing.sm,
};

export const dataFlowStatus: CSSProperties = {
  fontSize: typography.fontSize.xs,
  fontWeight: typography.fontWeight.semibold,
  color: "currentColor",
  marginTop: spacing.sm,
  textTransform: "capitalize",
};

// ── Chart Styles ──────────────────────────────────────────────

export const chartContainer: CSSProperties = {
  height: 200,
};

export const chartSectionTitle: CSSProperties = {
  ...sectionTitle,
  marginBottom: spacing.md,
};

// ── Filter Styles ─────────────────────────────────────────────

export const filterInput: CSSProperties = {
  width: "100%",
  padding: `${spacing.sm}px ${spacing.md}px`,
  border: `1px solid ${colors.border}`,
  borderRadius: borderRadius.md,
  background: colors.surface,
  color: colors.text.primary,
  fontSize: typography.fontSize.sm,
  outline: "none",
  transition: "border-color 0.2s ease",
};

export const filterContainer: CSSProperties = {
  marginBottom: spacing.lg,
  display: "flex",
  gap: spacing.sm,
  alignItems: "center",
};

export const filterLabel: CSSProperties = {
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.semibold,
  color: colors.text.muted,
  whiteSpace: "nowrap",
};

export const statusFilterContainer: CSSProperties = {
  display: "flex",
  gap: spacing.sm,
  marginBottom: spacing.md,
};

export const statusFilterSelect: CSSProperties = {
  width: "100%",
  height: 42,
  borderRadius: borderRadius.md,
};

export const statusFilterButton = (isActive: boolean): CSSProperties => ({
  padding: `${spacing.xs}px ${spacing.sm}px`,
  border: `1px solid ${isActive ? colors.accent.cyan : colors.border}`,
  borderRadius: borderRadius.sm,
  background: isActive ? `${colors.accent.cyan}15` : colors.surface,
  color: isActive ? colors.accent.cyan : colors.text.secondary,
  fontSize: typography.fontSize.xs,
  fontWeight: typography.fontWeight.semibold,
  cursor: "pointer",
  transition: "all 0.2s ease",
  textTransform: "capitalize",
});