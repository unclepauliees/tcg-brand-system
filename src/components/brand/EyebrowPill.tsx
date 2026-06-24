import { CSSProperties } from "react";

interface EyebrowPillProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "sage";
  className?: string;
  style?: CSSProperties;
}

const variantStyles = {
  default: {
    border: "1.5px solid var(--color-border-default)",
    color: "var(--color-text-secondary)",
    backgroundColor: "transparent",
  },
  accent: {
    border: "1.5px solid var(--color-border-accent)",
    color: "var(--color-text-accent)",
    backgroundColor: "transparent",
  },
  sage: {
    border: "1.5px solid var(--color-border-sage)",
    color: "var(--color-bg-sage)",
    backgroundColor: "transparent",
  },
};

export function EyebrowPill({ children, variant = "default", className = "", style }: EyebrowPillProps) {
  return (
    <span
      className={`inline-flex items-center text-eyebrow ${className}`}
      style={{
        ...variantStyles[variant],
        borderRadius: "999px",
        padding: "6px 16px",
        letterSpacing: "0.2em",
        userSelect: "none",
        ...style,
      }}
    >
      {children}
    </span>
  );
}
