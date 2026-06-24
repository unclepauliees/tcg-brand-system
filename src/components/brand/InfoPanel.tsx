import { ReactNode } from "react";

interface InfoPanelProps {
  variant?: "dark-glass" | "off-white";
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function InfoPanel({
  variant = "dark-glass",
  eyebrow,
  title,
  children,
  className = "",
}: InfoPanelProps) {
  const isDark = variant === "dark-glass";

  return (
    <div
      className={`flex flex-col gap-4 p-8 ${className}`}
      style={{
        backgroundColor: isDark ? "var(--color-bg-surface)" : "var(--color-bg-invert)",
        border: `1px solid ${isDark ? "var(--color-border-subtle)" : "var(--color-border-subtle)"}`,
        borderRadius: "0px",
        color: isDark ? "var(--color-text-primary)" : "var(--color-text-on-invert)",
      }}
    >
      {eyebrow && (
        <span
          className="text-eyebrow"
          style={{
            color: isDark ? "var(--color-text-muted)" : "var(--color-mid-grey)",
          }}
        >
          {eyebrow}
        </span>
      )}

      {title && (
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            color: isDark ? "var(--color-text-primary)" : "var(--color-text-on-invert)",
            margin: 0,
          }}
        >
          {title}
        </h3>
      )}

      <div
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          lineHeight: 1.65,
          color: isDark ? "var(--color-text-secondary)" : "var(--color-text-on-invert)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
