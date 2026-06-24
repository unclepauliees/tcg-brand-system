import { CSSProperties } from "react";

interface DividerProps {
  variant?: "line" | "line-dot" | "line-dot-label";
  label?: string;
  className?: string;
  style?: CSSProperties;
}

export function Divider({ variant = "line", label, className = "", style }: DividerProps) {
  if (variant === "line") {
    return (
      <hr
        className={className}
        style={{
          ...style,
          border: "none",
          borderTop: "1px solid var(--color-border-subtle)",
          margin: 0,
        }}
      />
    );
  }

  if (variant === "line-dot") {
    return (
      <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
        <div style={{ flex: 1, height: "1.5px", backgroundColor: "var(--color-border-accent)" }} />
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: "var(--color-bg-accent)",
            flexShrink: 0,
          }}
        />
      </div>
    );
  }

  if (variant === "line-dot-label") {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <div style={{ height: "1.5px", width: "32px", backgroundColor: "var(--color-border-accent)", flexShrink: 0 }} />
        <div style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)", flexShrink: 0 }} />
        {label && (
          <span className="text-eyebrow" style={{ color: "var(--color-text-muted)" }}>
            {label}
          </span>
        )}
      </div>
    );
  }

  return null;
}
