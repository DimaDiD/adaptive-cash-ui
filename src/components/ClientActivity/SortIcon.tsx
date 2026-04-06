import { ChevronUp, ChevronDown } from "lucide-react";

interface SortIconProps {
  active:    boolean;
  direction: "asc" | "desc";
}

export function SortIcon({ active, direction }: SortIconProps) {
  if (!active) {
    return <ChevronDown size={12} style={{ opacity: 0.25 }} />;
  }

  return direction === "asc"
    ? <ChevronUp size={12} color="#22d3ee" />
    : <ChevronDown size={12} color="#22d3ee" />;
}