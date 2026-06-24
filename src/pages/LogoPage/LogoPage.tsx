import { EyebrowPill, Divider } from "../../components";

const MISUSE = [
  { label: "Stretch horizontally", style: { transform: "scaleX(1.5)" } },
  { label: "Stretch vertically", style: { transform: "scaleY(1.5)" } },
  { label: "Drop shadow", style: { textShadow: "4px 4px 12px rgba(200,163,92,0.8)" } },
  { label: "Outline / stroke", style: { WebkitTextStroke: "1px var(--color-bg-accent)", color: "transparent" } },
  { label: "Low contrast", style: { color: "#5A5A58" } },
  { label: "Recolor accent", style: { color: "#4A90D9" } },
];

function LogoWordmark({ style: overrideStyle, invert = false }: { style?: React.CSSProperties; invert?: boolean }) {
  const base: React.CSSProperties = {
    fontFamily: "var(--font-display)",
    lineHeight: 1.05,
    display: "inline-flex",
    flexDirection: "column",
    ...overrideStyle,
  };

  const ground = invert ? "var(--color-text-on-invert)" : "var(--color-text-primary)";
  const muted = invert ? "rgba(28,28,26,0.55)" : "var(--color-text-secondary)";

  return (
    <div style={base}>
      <span style={{ fontWeight: 300, fontSize: "clamp(0.6rem, 1.5vw, 0.9rem)", color: muted, letterSpacing: "0.04em" }}>the</span>
      <span style={{ fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 3.5rem)", color: ground, letterSpacing: "-0.04em", lineHeight: 1 }}>CONCRETE</span>
      <span style={{ fontWeight: 300, fontSize: "clamp(1.2rem, 2.5vw, 2.2rem)", color: muted, letterSpacing: "-0.01em", lineHeight: 1.05 }}>GROUP</span>
    </div>
  );
}

export default function LogoPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">05 — Logo</EyebrowPill>
        <h1
          style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 4.5rem)", letterSpacing: "-0.03em",
            color: "var(--color-text-primary)", margin: "0 0 16px", lineHeight: 1,
          }}
        >
          Logo System
        </h1>
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(200,163,92,0.1)",
            border: "1.5px solid var(--color-border-accent)",
            padding: "12px 20px",
            marginBottom: "24px",
          }}
        >
          <p className="text-eyebrow" style={{ color: "var(--color-state-warning)" }}>
            ⚠ Official logo artwork must be supplied by TCG. This page documents construction rules and usage standards only. Do not generate or approximate the final logo.
          </p>
        </div>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          The wordmark is the system. There is no separate icon or monogram — the heavy/light weight
          contrast IS the logo. These rules codify how it works, where it lives, and what it must never do.
        </p>
      </section>

      {/* Construction */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Construction Logic" className="mb-8" />
        <div className="grid gap-8" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <div
              className="flex items-center justify-center p-12"
              style={{ backgroundColor: "var(--color-bg-surface)", border: "1px solid var(--color-border-subtle)", marginBottom: "16px" }}
            >
              <LogoWordmark />
            </div>
            <p className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "8px" }}>Dark ground (primary)</p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              Default usage — off-white wordmark on concrete-black or neutral-800 ground.
            </p>
          </div>
          <div>
            <div
              className="flex items-center justify-center p-12"
              style={{ backgroundColor: "var(--color-bg-invert)", border: "1px solid var(--color-border-subtle)", marginBottom: "16px" }}
            >
              <LogoWordmark invert />
            </div>
            <p className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "8px" }}>Light ground (inverted)</p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              For off-white or white sections — wordmark in concrete-black.
            </p>
          </div>
        </div>
      </section>

      {/* Clear space */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Clear Space" className="mb-8" />
        <div className="grid gap-8" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, marginBottom: "16px" }}>
              Minimum clear space equals the cap height of "CONCRETE" on all sides.
              No text, images, or graphic elements may enter this zone.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {[
                "Digital — minimum 16px clear space at any size",
                "Print — minimum 6mm clear space",
                "Minimum digital size: 120px wide",
                "Minimum print size: 35mm wide",
              ].map(rule => (
                <li key={rule} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-border-accent)" }}>·</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div>
            {/* Clear space diagram */}
            <div
              className="flex items-center justify-center"
              style={{
                backgroundColor: "var(--color-bg-surface)",
                border: "1px solid var(--color-border-subtle)",
                padding: "48px",
                position: "relative",
              }}
            >
              <div
                style={{
                  border: "1px dashed var(--color-border-accent)",
                  padding: "24px",
                  opacity: 0.6,
                }}
              >
                <LogoWordmark />
              </div>
              <span
                style={{
                  position: "absolute",
                  bottom: "8px",
                  right: "12px",
                  fontFamily: "var(--font-eyebrow)",
                  fontSize: "9px",
                  color: "var(--color-text-muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Clear space zone (dashed)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Misuse gallery */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "80px" }}
      >
        <Divider variant="line-dot-label" label="Misuse Gallery" className="mb-4" />
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, marginBottom: "32px" }}>
          These treatments are prohibited. Each one violates a core brand principle —
          structural integrity, legibility, or typographic authority.
        </p>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}>
          {MISUSE.map(m => (
            <div
              key={m.label}
              style={{
                backgroundColor: "var(--color-bg-surface)",
                border: "1.5px solid var(--color-state-error)",
                padding: "24px",
              }}
            >
              <div
                className="flex items-center justify-center mb-4"
                style={{ minHeight: "80px", overflow: "hidden" }}
              >
                <div style={{ fontFamily: "var(--font-display)", lineHeight: 1.05, ...m.style }}>
                  <div style={{ fontWeight: 300, fontSize: "9px", color: "var(--color-text-secondary)", letterSpacing: "0.04em" }}>the</div>
                  <div style={{ fontWeight: 900, fontSize: "20px", letterSpacing: "-0.04em", lineHeight: 1 }}>CONCRETE</div>
                  <div style={{ fontWeight: 300, fontSize: "13px", letterSpacing: "-0.01em" }}>GROUP</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "var(--color-state-error)", fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  ✗ {m.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
