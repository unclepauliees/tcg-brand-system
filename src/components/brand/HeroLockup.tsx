interface HeroLockupProps {
  heavy: string;
  light: string;
  prefix?: string;
  size?: "xl" | "lg" | "md";
  showRule?: boolean;
  invert?: boolean;
  className?: string;
}

const sizeClasses = {
  xl: { heavy: "text-display-xl", light: "text-display-light-xl" },
  lg: { heavy: "text-display-lg", light: "text-display-lg" },
  md: { heavy: "text-display-md", light: "text-display-md" },
};

const sizeWeights = {
  xl: { heavy: "900", light: "300" },
  lg: { heavy: "900", light: "300" },
  md: { heavy: "900", light: "300" },
};

export function HeroLockup({
  heavy,
  light,
  prefix,
  size = "xl",
  showRule = true,
  invert = false,
  className = "",
}: HeroLockupProps) {
  const textColor = invert ? "var(--color-text-on-invert)" : "var(--color-text-primary)";
  const mutedColor = invert ? "var(--color-text-on-invert)" : "var(--color-text-secondary)";
  const { heavy: heavyClass, light: lightClass } = sizeClasses[size];

  return (
    <div className={`flex flex-col ${className}`} style={{ fontFamily: "var(--font-display)" }}>
      {prefix && (
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            fontSize: "clamp(0.75rem, 1.5vw, 1.25rem)",
            letterSpacing: "0.04em",
            color: mutedColor,
            lineHeight: 1,
            marginBottom: "2px",
          }}
        >
          {prefix}
        </span>
      )}

      <span
        className={heavyClass}
        style={{
          fontWeight: sizeWeights[size].heavy,
          color: textColor,
          display: "block",
        }}
      >
        {heavy}
      </span>

      <span
        className={lightClass}
        style={{
          fontWeight: sizeWeights[size].light,
          color: mutedColor,
          display: "block",
          marginTop: "-0.05em",
        }}
      >
        {light}
      </span>

      {showRule && (
        <div
          className="flex items-center gap-2 mt-4"
          aria-hidden="true"
          style={{ alignSelf: "flex-start" }}
        >
          <div
            style={{
              width: "48px",
              height: "1.5px",
              backgroundColor: "var(--color-border-accent)",
            }}
          />
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "var(--color-bg-accent)",
            }}
          />
        </div>
      )}
    </div>
  );
}
