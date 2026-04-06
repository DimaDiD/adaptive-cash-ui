import type { ReactNode } from "react";
import { card } from "../../styles/components";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Card({ children, className, style }: CardProps) {
  return (
    <div
      className={className}
      style={{ ...card, ...style }}
    >
      {children}
    </div>
  );
}