interface StatBlockProps {
  value: string;
  label: string;
  supporting?: string;
  size?: "standard" | "large" | "inline";
  invert?: boolean;
  className?: string;
}

export function StatBlock({
  value,
  label,
  supporting,
  size = "standard",
  invert = false,
  className = "",
}: StatBlockProps) {
  const textColor = invert ? "var(--color-text-on-invert)" : "var(--color-text-accent)";
  const labelColor = invert ? "var(--color-text-on-invert)" : "var(--color-text-primary)";
  const supportColor = invert ? "var(--color-text-on-invert)" : "var(--color-text-muted)";

  if (size === "inline") {
    return (
      <div className={`flex items-baseline gap-3 ${className}`}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: textColor,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {value}
        </span>
        <div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 500,
              color: labelColor,
              lineHeight: 1.2,
            }}
          >
            {label}
          </div>
          {supporting && (
            <div
              style={{
                fontFamily: "var(--font-eyebrow)",
                fontSize: "10px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: supportColor,
                marginTop: "3px",
              }}
            >
              {supporting}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${size === "large" ? "gap-2" : "gap-1"} ${className}`}>
      <div
        className="text-stat"
        style={{ color: textColor }}
        aria-label={`${value} ${label}`}
      >
        {value}
      </div>

      <div
        style={{
          fontFamily: "var(--font-eyebrow)",
          fontSize: size === "large" ? "12px" : "11px",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: labelColor,
          lineHeight: 1,
        }}
      >
        {label}
      </div>

      {supporting && (
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: supportColor,
            lineHeight: 1.5,
            marginTop: "4px",
            maxWidth: "24ch",
          }}
        >
          {supporting}
        </div>
      )}
    </div>
  );
}
