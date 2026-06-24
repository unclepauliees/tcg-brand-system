import { EyebrowPill, Divider } from "../../components";

// WCAG 2.1 contrast ratio calculation
function getLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (c: number) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return parseFloat(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function wcagLevel(ratio: number): { level: string; pass: boolean; large: boolean } {
  if (ratio >= 7.0)  return { level: "AAA", pass: true, large: true };
  if (ratio >= 4.5)  return { level: "AA",  pass: true, large: true };
  if (ratio >= 3.0)  return { level: "AA Large", pass: true, large: true };
  return { level: "FAIL", pass: false, large: false };
}

const PALETTE = [
  { name: "Concrete Black",  hex: "#1C1C1A", role: "Primary dark ground",    status: "APPROXIMATE" },
  { name: "Brass",           hex: "#C8A35C", role: "Primary accent",          status: "APPROXIMATE" },
  { name: "Sage",            hex: "#6E7656", role: "Secondary accent",         status: "APPROXIMATE" },
  { name: "Off-White",       hex: "#ECEAE3", role: "Light ground",            status: "APPROXIMATE" },
  { name: "Mid Grey",        hex: "#4A4D45", role: "Neutral mid-tone",         status: "APPROXIMATE" },
  { name: "True Black",      hex: "#0F0F0D", role: "Maximum depth",            status: "CONFIRMED" },
  { name: "Neutral 300",     hex: "#BAB6AB", role: "Secondary text on dark",  status: "CONFIRMED" },
  { name: "Neutral 700",     hex: "#333330", role: "Subtle borders",           status: "CONFIRMED" },
  { name: "Neutral 800",     hex: "#242421", role: "Elevated surface",         status: "CONFIRMED" },
];

// Matrix: text colors × background colors
const TEXT_COLORS   = ["#ECEAE3", "#C8A35C", "#BAB6AB", "#6B6860"];
const BG_COLORS     = ["#1C1C1A", "#242421", "#333330", "#ECEAE3", "#F5F3EC"];
const TEXT_LABELS   = ["Off-White", "Brass", "Neutral-300", "Neutral-500"];
const BG_LABELS     = ["Concrete Black", "Neutral-800", "Neutral-700", "Off-White", "Neutral-50"];

const SEMANTIC_ROLES = [
  { token: "--color-bg-base",           value: "#1C1C1A", description: "Primary site ground" },
  { token: "--color-bg-surface",        value: "#242421", description: "Elevated surface" },
  { token: "--color-bg-surface-raised", value: "#333330", description: "Cards, panels" },
  { token: "--color-bg-invert",         value: "#ECEAE3", description: "Light ground sections" },
  { token: "--color-text-primary",      value: "#ECEAE3", description: "Primary text on dark" },
  { token: "--color-text-secondary",    value: "#BAB6AB", description: "Supporting text" },
  { token: "--color-text-muted",        value: "#6B6860", description: "De-emphasised text" },
  { token: "--color-text-accent",       value: "#C8A35C", description: "Brass highlight" },
  { token: "--color-border-subtle",     value: "#333330", description: "Hairline dividers" },
  { token: "--color-border-accent",     value: "#C8A35C", description: "Brass borders" },
  { token: "--color-border-sage",       value: "#6E7656", description: "Sage borders" },
];

export default function ColorPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>

      {/* Header */}
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">02 — Color</EyebrowPill>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 4.5rem)",
            letterSpacing: "-0.03em",
            color: "var(--color-text-primary)",
            margin: "0 0 16px",
            lineHeight: 1,
          }}
        >
          Color System
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Five brand colors. An 11-stop neutral ramp. Token-based semantic roles.
          Every pair documented against WCAG 2.1 AA — non-negotiable for a
          trust-selling agency.
        </p>
      </section>

      {/* Brand palette */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Brand Core" className="mb-8" />
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}>
          {PALETTE.map(color => {
            return (
              <div
                key={color.hex}
                style={{
                  backgroundColor: color.hex,
                  border: "1px solid var(--color-border-subtle)",
                }}
              >
                {/* Swatch body */}
                <div style={{ height: "120px" }} />
                {/* Info */}
                <div
                  className="p-4"
                  style={{ backgroundColor: "var(--color-bg-surface)" }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 900,
                      fontSize: "13px",
                      letterSpacing: "-0.01em",
                      color: "var(--color-text-primary)",
                      marginBottom: "2px",
                    }}
                  >
                    {color.name}
                  </div>
                  <div style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.1em", color: "var(--color-text-muted)", marginBottom: "4px" }}>
                    {color.hex}
                  </div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)", marginBottom: "6px" }}>
                    {color.role}
                  </div>
                  {color.status === "APPROXIMATE" && (
                    <span
                      style={{
                        fontFamily: "var(--font-eyebrow)",
                        fontSize: "9px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--color-state-warning)",
                        backgroundColor: "rgba(200,163,92,0.1)",
                        padding: "2px 6px",
                        borderRadius: "2px",
                      }}
                    >
                      ⚠ Approximate
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Semantic token table */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Semantic Roles" className="mb-8" />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-body)", fontSize: "13px" }}>
            <thead>
              <tr>
                {["Token", "Value", "Swatch", "Role"].map(h => (
                  <th
                    key={h}
                    style={{
                      fontFamily: "var(--font-eyebrow)",
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--color-text-muted)",
                      padding: "0 16px 12px 0",
                      textAlign: "left",
                      borderBottom: "1px solid var(--color-border-subtle)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SEMANTIC_ROLES.map((role) => (
                <tr
                  key={role.token}
                  style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
                >
                  <td style={{ padding: "12px 16px 12px 0", color: "var(--color-text-accent)", fontFamily: "var(--font-eyebrow)", fontSize: "11px", letterSpacing: "0.05em" }}>
                    {role.token}
                  </td>
                  <td style={{ padding: "12px 16px 12px 0", color: "var(--color-text-secondary)", fontFamily: "var(--font-eyebrow)", fontSize: "11px" }}>
                    {role.value}
                  </td>
                  <td style={{ padding: "12px 16px 12px 0" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "20px",
                        backgroundColor: role.value,
                        border: "1px solid var(--color-border-subtle)",
                        borderRadius: "2px",
                      }}
                    />
                  </td>
                  <td style={{ padding: "12px 0", color: "var(--color-text-secondary)" }}>
                    {role.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Contrast matrix */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "80px" }}
      >
        <Divider variant="line-dot-label" label="WCAG 2.1 Contrast Matrix" className="mb-4" />
        <p style={{ color: "var(--color-text-muted)", fontSize: "13px", marginBottom: "32px", lineHeight: 1.6 }}>
          AA requires ≥4.5:1 for normal text, ≥3:1 for large text (&gt;18px bold or &gt;24px regular).
          Any FAIL pair is prohibited for text use.
        </p>

        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse", fontFamily: "var(--font-eyebrow)", fontSize: "10px" }}>
            <thead>
              <tr>
                <th style={{ padding: "0 16px 12px 0", textAlign: "left", color: "var(--color-text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 400 }}>
                  Text ↓ / Bg →
                </th>
                {BG_COLORS.map((bg, bi) => (
                  <th
                    key={bg}
                    style={{
                      padding: "0 8px 12px",
                      textAlign: "center",
                      color: "var(--color-text-muted)",
                      letterSpacing: "0.08em",
                      fontWeight: 400,
                      minWidth: "100px",
                    }}
                  >
                    <div style={{ width: "100%", height: "20px", backgroundColor: bg, border: "1px solid var(--color-border-subtle)", borderRadius: "2px", marginBottom: "4px" }} />
                    {BG_LABELS[bi]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEXT_COLORS.map((tc, ti) => (
                <tr key={tc} style={{ borderTop: "1px solid var(--color-border-subtle)" }}>
                  <td style={{ padding: "12px 16px 12px 0", color: "var(--color-text-muted)", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "16px", height: "16px", backgroundColor: tc, border: "1px solid var(--color-border-subtle)", borderRadius: "2px", flexShrink: 0 }} />
                      {TEXT_LABELS[ti]}
                    </div>
                  </td>
                  {BG_COLORS.map(bg => {
                    const ratio = contrastRatio(tc, bg);
                    const { level, pass } = wcagLevel(ratio);
                    const isSame = tc.toLowerCase() === bg.toLowerCase();
                    return (
                      <td
                        key={bg}
                        style={{
                          padding: "12px 8px",
                          textAlign: "center",
                          backgroundColor: isSame ? "var(--color-bg-surface-raised)" : undefined,
                        }}
                      >
                        {isSame ? (
                          <span style={{ color: "var(--color-text-muted)" }}>—</span>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <span
                              style={{
                                fontFamily: "var(--font-display)",
                                fontWeight: 900,
                                fontSize: "13px",
                                color: pass ? "var(--color-state-success)" : "var(--color-state-error)",
                              }}
                            >
                              {ratio}:1
                            </span>
                            <span
                              style={{
                                fontSize: "9px",
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                backgroundColor: pass ? "rgba(74,124,89,0.15)" : "rgba(192,57,43,0.15)",
                                color: pass ? "var(--color-state-success)" : "var(--color-state-error)",
                                padding: "2px 6px",
                                borderRadius: "2px",
                              }}
                            >
                              {level}
                            </span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ marginTop: "24px", color: "var(--color-text-muted)", fontSize: "12px", fontFamily: "var(--font-eyebrow)", letterSpacing: "0.05em" }}>
          ⚠ Contrast ratios are calculated from APPROXIMATE hex values. Recalculate after TCG confirms final values.
        </p>
      </section>
    </div>
  );
}
