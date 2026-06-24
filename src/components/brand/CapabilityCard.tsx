import { ReactNode } from "react";

interface CapabilityCardProps {
  eyebrow?: string;
  title: string;
  body: string;
  variant?: "bordered" | "glass-dark";
  className?: string;
  children?: ReactNode;
}

export function CapabilityCard({
  eyebrow,
  title,
  body,
  variant = "bordered",
  className = "",
  children,
}: CapabilityCardProps) {
  const bordered = variant === "bordered";

  return (
    <article
      className={`flex flex-col gap-4 p-8 transition-tcg-base group ${className}`}
      style={{
        backgroundColor: bordered ? "transparent" : "var(--color-bg-surface)",
        border: bordered
          ? "1.5px solid var(--color-border-default)"
          : "1px solid var(--color-border-subtle)",
        borderRadius: "0px",
        position: "relative",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = bordered
          ? "var(--color-border-accent)"
          : "var(--color-border-default)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = bordered
          ? "var(--color-border-default)"
          : "var(--color-border-subtle)";
      }}
    >
      {/* Accent corner — brand signature */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "3px",
          height: "32px",
          backgroundColor: "var(--color-bg-accent)",
          opacity: 0,
          transition: "opacity var(--motion-base)",
        }}
        className="group-hover:opacity-100"
      />

      {eyebrow && (
        <span className="text-eyebrow" style={{ color: "var(--color-text-muted)" }}>
          {eyebrow}
        </span>
      )}

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
          letterSpacing: "-0.02em",
          color: "var(--color-text-primary)",
          lineHeight: 1.1,
          margin: 0,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "var(--color-text-secondary)",
          lineHeight: 1.65,
          margin: 0,
          flex: 1,
        }}
      >
        {body}
      </p>

      {children}
    </article>
  );
}
