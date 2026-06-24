interface Tier {
  label: string;
  sublabel?: string;
  variant?: "accent" | "sage" | "default";
}

interface TieredLabelRowProps {
  tiers: Tier[];
  showConnectors?: boolean;
  className?: string;
}

const tierColors = {
  accent:  { border: "var(--color-border-accent)", text: "var(--color-text-accent)", bg: "rgba(200,163,92,0.08)" },
  sage:    { border: "var(--color-border-sage)",   text: "var(--color-bg-sage)",     bg: "rgba(110,118,86,0.08)" },
  default: { border: "var(--color-border-default)", text: "var(--color-text-secondary)", bg: "transparent" },
};

export function TieredLabelRow({ tiers, showConnectors = true, className = "" }: TieredLabelRowProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${className}`}
      role="list"
      aria-label="Tiered labels"
    >
      {tiers.map((tier, idx) => {
        const colors = tierColors[tier.variant ?? "default"];
        return (
          <div key={idx} className="flex items-center gap-3" role="listitem">
            <div
              style={{
                border: `1.5px solid ${colors.border}`,
                backgroundColor: colors.bg,
                borderRadius: "999px",
                padding: "8px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "2px",
              }}
            >
              <span
                className="text-eyebrow"
                style={{ color: colors.text, letterSpacing: "0.15em", fontSize: "10px" }}
              >
                {tier.label}
              </span>
              {tier.sublabel && (
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "11px",
                    color: "var(--color-text-muted)",
                    letterSpacing: "0",
                  }}
                >
                  {tier.sublabel}
                </span>
              )}
            </div>

            {/* Connector arrow — not after last item */}
            {showConnectors && idx < tiers.length - 1 && (
              <svg
                width="16"
                height="8"
                viewBox="0 0 16 8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 4h13M10 1l3 3-3 3"
                  stroke="var(--color-border-default)"
                  strokeWidth="1"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
