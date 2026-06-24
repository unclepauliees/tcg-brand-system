interface RingLabel {
  label: string;
  sublabel?: string;
}

interface RippleDiagramProps {
  rings?: RingLabel[];
  centerLabel?: string;
  centerSublabel?: string;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const RING_SIZES = {
  sm: [120, 200, 280],
  md: [160, 260, 360],
  lg: [200, 320, 440],
};

const RING_COLORS = [
  { border: "var(--color-border-accent)",   fill: "rgba(200,163,92,0.06)" },
  { border: "var(--color-border-sage)",     fill: "rgba(110,118,86,0.05)" },
  { border: "var(--color-border-default)",  fill: "rgba(74,77,69,0.04)" },
  { border: "var(--color-border-subtle)",   fill: "rgba(51,51,48,0.03)" },
  { border: "var(--color-border-subtle)",   fill: "rgba(36,36,33,0.02)" },
];

const DEFAULT_RINGS: RingLabel[] = [
  { label: "BRAND", sublabel: "Foundation" },
  { label: "PR 4.0", sublabel: "Cultural Reach" },
  { label: "CULTURE", sublabel: "Movement" },
];

export function RippleDiagram({
  rings = DEFAULT_RINGS,
  centerLabel = "TCG",
  centerSublabel = "Senior-led",
  animated = false,
  size = "md",
  className = "",
}: RippleDiagramProps) {
  const ringDiameters = RING_SIZES[size];
  const maxSize = ringDiameters[ringDiameters.length - 1];
  const containerSize = maxSize + 48;

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: containerSize, height: containerSize }}
      role="img"
      aria-label={`Ripple diagram showing ${rings.map(r => r.label).join(", ")} emanating from ${centerLabel}`}
    >
      {/* Rings — rendered outside-in so inner rings appear on top */}
      {[...rings].reverse().map((ring, revIdx) => {
        const idx = rings.length - 1 - revIdx;
        const diameter = ringDiameters[idx] ?? ringDiameters[ringDiameters.length - 1] + idx * 80;
        const colors = RING_COLORS[idx] ?? RING_COLORS[RING_COLORS.length - 1];

        return (
          <div
            key={idx}
            className="absolute"
            style={{
              width: diameter,
              height: diameter,
              borderRadius: "50%",
              border: `1.5px solid ${colors.border}`,
              backgroundColor: colors.fill,
              transition: animated ? "all 0.6s cubic-bezier(0, 0, 0.2, 1)" : "none",
            }}
          >
            {/* Ring label at top */}
            <div
              style={{
                position: "absolute",
                top: "-1px",
                left: "50%",
                transform: "translate(-50%, -100%)",
                paddingBottom: "6px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              <div
                className="text-eyebrow"
                style={{ color: colors.border, fontSize: "9px", letterSpacing: "0.2em" }}
              >
                {ring.label}
              </div>
              {ring.sublabel && (
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "10px",
                    color: "var(--color-text-muted)",
                    marginTop: "2px",
                  }}
                >
                  {ring.sublabel}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Center dot */}
      <div
        className="absolute flex flex-col items-center justify-center text-center"
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          backgroundColor: "var(--color-bg-accent)",
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "13px",
            letterSpacing: "-0.02em",
            color: "var(--color-text-on-accent)",
            lineHeight: 1,
          }}
        >
          {centerLabel}
        </span>
        {centerSublabel && (
          <span
            style={{
              fontFamily: "var(--font-eyebrow)",
              fontSize: "8px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-text-on-accent)",
              opacity: 0.7,
              marginTop: "3px",
            }}
          >
            {centerSublabel}
          </span>
        )}
      </div>
    </div>
  );
}
