import { EyebrowPill, Divider } from "../../components";

const TYPE_SCALE = [
  { token: "text-xs",   size: "11px",  weight: "400", lh: "1.0",  usage: "Eyebrow / label text",       sample: "AGENCY — COMMUNICATIONS" },
  { token: "text-sm",   size: "13px",  weight: "400", lh: "1.1",  usage: "Captions, meta",              sample: "Senior-led, full-service PR" },
  { token: "text-base", size: "16px",  weight: "400", lh: "1.6",  usage: "Body copy (minimum)",         sample: "We build brands that last." },
  { token: "text-md",   size: "18px",  weight: "400", lh: "1.6",  usage: "Large body / lead paragraph", sample: "Communications as infrastructure." },
  { token: "text-lg",   size: "21px",  weight: "900", lh: "1.25", usage: "Card headings",               sample: "Cultural credibility" },
  { token: "text-xl",   size: "24px",  weight: "900", lh: "1.2",  usage: "Section headings",            sample: "The PR 4.0 Model" },
  { token: "text-2xl",  size: "32px",  weight: "900", lh: "1.1",  usage: "Sub-display",                 sample: "Structural. Senior." },
  { token: "text-3xl",  size: "40px",  weight: "900", lh: "1.1",  usage: "Page titles",                 sample: "We don't chase." },
  { token: "text-4xl",  size: "56px",  weight: "900", lh: "1.0",  usage: "Display — small",             sample: "CONCRETE" },
  { token: "text-5xl",  size: "72px",  weight: "900", lh: "1.0",  usage: "Display — medium",            sample: "BUILD." },
  { token: "text-6xl",  size: "96px",  weight: "900", lh: "1.0",  usage: "Display — large",             sample: "LAST." },
  { token: "text-7xl",  size: "128px", weight: "900", lh: "1.0",  usage: "Display — hero",              sample: "TCG" },
];

const TYPE_ROLES = [
  {
    role: "Display Heavy",
    family: "Archivo Black (stand-in)",
    weight: "900 Black",
    usage: "Hero words — 'CONCRETE'. Uppercase, maximum weight.",
    specimen: "CONCRETE",
    styles: { fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(3rem, 8vw, 8rem)", letterSpacing: "-0.04em", lineHeight: 1, color: "var(--color-text-primary)" },
    note: "STAND-IN — confirm licensed face with TCG",
  },
  {
    role: "Display Light",
    family: "Archivo (stand-in)",
    weight: "300 Light",
    usage: "Paired word — 'GROUP', 'the'. The weight contrast is the brand signature.",
    specimen: "GROUP",
    styles: { fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(2rem, 5.5vw, 6rem)", letterSpacing: "-0.01em", lineHeight: 1.05, color: "var(--color-text-secondary)" },
    note: "STAND-IN",
  },
  {
    role: "Eyebrow / Label",
    family: "Space Mono (stand-in)",
    weight: "400 Regular",
    usage: "Pill labels, section wayfinding — 'AGENCY', 'WHERE', 'WHO', 'HOW'",
    specimen: "AGENCY — PR 4.0",
    styles: { fontFamily: "var(--font-eyebrow)", fontWeight: 400, fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-text-muted)", lineHeight: 1 },
    note: "STAND-IN",
  },
  {
    role: "Body",
    family: "Inter (stand-in)",
    weight: "400 Regular / 500 Medium",
    usage: "Running copy. Zero styling ego — content must do the work.",
    specimen: "We operate as an extension of your executive team. Senior talent. Real results. No intermediaries.",
    styles: { fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "16px", lineHeight: 1.65, color: "var(--color-text-secondary)", letterSpacing: "0" },
    note: "STAND-IN",
  },
  {
    role: "Stat / Data",
    family: "Archivo Black (stand-in)",
    weight: "900 Black — tabular",
    usage: "Big numbers in stat blocks. Tabular figures prevent layout shift.",
    specimen: "[XX]+",
    styles: { fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(3rem, 6vw, 7rem)", letterSpacing: "-0.04em", lineHeight: 1, color: "var(--color-text-accent)", fontVariantNumeric: "tabular-nums" as const },
    note: "STAND-IN",
  },
];

const FLUID_SCALE = [
  { name: "text-display-xl",       range: "56px → 144px",  usage: "Hero — main page title",      clamp: "clamp(3.5rem, 8vw + 1rem, 9rem)" },
  { name: "text-display-lg",       range: "40px → 96px",   usage: "Display — section hero",      clamp: "clamp(2.5rem, 5vw + 0.75rem, 6rem)" },
  { name: "text-display-md",       range: "32px → 64px",   usage: "Display — medium emphasis",   clamp: "clamp(2rem, 3.5vw + 0.5rem, 4rem)" },
  { name: "text-display-light-xl", range: "40px → 96px",   usage: "Light pair to display-xl",    clamp: "clamp(2.5rem, 5vw + 0.5rem, 6rem)" },
  { name: "text-heading-lg",       range: "24px → 40px",   usage: "Section heading",             clamp: "clamp(1.5rem, 2.5vw + 0.5rem, 2.5rem)" },
  { name: "text-heading-md",       range: "20px → 32px",   usage: "Card heading",                clamp: "clamp(1.25rem, 2vw + 0.25rem, 2rem)" },
  { name: "text-stat",             range: "48px → 112px",  usage: "Stat block number",           clamp: "clamp(3rem, 6vw + 1rem, 7rem)" },
  { name: "text-eyebrow",          range: "11px (fixed)",  usage: "Pill / wayfinding label",     clamp: "11px" },
  { name: "text-body-lg",          range: "16px → 20px",   usage: "Lead paragraph",              clamp: "clamp(1rem, 1.25vw + 0.25rem, 1.25rem)" },
];

export default function TypographyPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>

      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-4 lg:mb-8">03 — Typography</EyebrowPill>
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
          Type System
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Five roles. One modular scale. Fluid from 375px to 1440px via <code style={{ fontFamily: "var(--font-eyebrow)", fontSize: "12px", color: "var(--color-text-accent)" }}>clamp()</code>.
          The heavy/light weight contrast is encoded as a first-class brand pattern.
        </p>
      </section>

      {/* Type role specimens */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Type Roles" className="mb-8" />
        <div className="flex flex-col gap-0">
          {TYPE_ROLES.map((role) => (
            <div
              key={role.role}
              className="py-6 lg:py-10"
              style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
            >
              <div className="type-role-grid">
                <div className="flex flex-col gap-1 pt-1">
                  <span className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "6px" }}>
                    Role
                  </span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px", color: "var(--color-text-primary)", letterSpacing: "-0.01em" }}>
                    {role.role}
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)", marginTop: "2px" }}>
                    {role.family}
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>
                    {role.weight}
                  </span>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-secondary)", lineHeight: 1.5, marginTop: "8px" }}>
                    {role.usage}
                  </p>
                  {role.note && (
                    <span style={{ fontFamily: "var(--font-eyebrow)", fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-state-warning)", marginTop: "8px" }}>
                      ⚠ {role.note}
                    </span>
                  )}
                </div>
                <div
                  className="flex items-center"
                  style={{
                    padding: "clamp(16px, 4vw, 32px)",
                    backgroundColor: "var(--color-bg-surface)",
                    overflow: "hidden",
                    minHeight: "80px",
                  }}
                >
                  <span style={{ ...role.styles, maxWidth: "100%" }}>{role.specimen}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HeroLockup pattern specimen */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Brand Signature — Heavy/Light Lockup" className="mb-8" />
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", marginBottom: "40px", maxWidth: "52ch" }}>
          The weight contrast is the wordmark DNA. Encode it as a reusable pattern — never recreate ad hoc.
        </p>

        {/* Live specimen */}
        <div
          className="p-6 lg:p-12 flex flex-col items-start"
          style={{ backgroundColor: "var(--color-bg-surface)", marginBottom: "32px", overflow: "hidden" }}
        >
          <div style={{ fontFamily: "var(--font-display)", lineHeight: 1.05 }}>
            <div style={{ fontWeight: 300, fontSize: "clamp(1.25rem, 3vw, 3rem)", color: "var(--color-text-secondary)", letterSpacing: "0.02em" }}>
              the
            </div>
            <div style={{ fontWeight: 900, fontSize: "clamp(3rem, 8vw, 9rem)", color: "var(--color-text-primary)", letterSpacing: "-0.04em", lineHeight: 1 }}>
              CONCRETE
            </div>
            <div style={{ fontWeight: 300, fontSize: "clamp(2rem, 5vw, 6rem)", color: "var(--color-text-secondary)", letterSpacing: "-0.01em", lineHeight: 1.05 }}>
              GROUP
            </div>
          </div>
          <div className="flex items-center gap-2 mt-6" aria-hidden="true">
            <div style={{ width: "48px", height: "1.5px", backgroundColor: "var(--color-border-accent)" }} />
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
          </div>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-success)", marginBottom: "8px" }}>DO</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
              {["Always pair heavy + light together in this order", "Heavy on top or left; light below or right", "Use <HeroLockup> component — never recreate manually", "Include the rule-dot motif when layout permits"].map(d => (
                <li key={d} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-state-success)" }}>—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-error)", marginBottom: "8px" }}>DON'T</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
              {["Set both words in the same weight", "Add gradient, shadow, or outline to either word", "Set the wordmark in brand colors other than off-white or true black", "Stack more than 3 display words without design review"].map(d => (
                <li key={d} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-state-error)" }}>—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modular scale table */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Modular Scale" className="mb-8" />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Token", "Size", "Weight", "Line Height", "Usage", "Sample"].map(h => (
                  <th key={h} style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-muted)", padding: "0 16px 12px 0", textAlign: "left", borderBottom: "1px solid var(--color-border-subtle)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TYPE_SCALE.map(row => (
                <tr key={row.token} style={{ borderBottom: "1px solid var(--color-border-subtle)" }}>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-accent)", letterSpacing: "0.04em" }}>{row.token}</td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-secondary)" }}>{row.size}</td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-secondary)" }}>{row.weight}</td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-secondary)" }}>{row.lh}</td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>{row.usage}</td>
                  <td style={{ padding: "10px 0", fontFamily: "var(--font-display)", fontWeight: Number(row.weight), fontSize: Math.min(parseInt(row.size), 24) + "px", color: "var(--color-text-primary)", letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "200px" }}>
                    {row.sample}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fluid scale */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "80px" }}
      >
        <Divider variant="line-dot-label" label="Fluid Scale — CSS Utilities" className="mb-8" />
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", marginBottom: "32px", maxWidth: "52ch" }}>
          Applied via utility class in <code style={{ fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-accent)" }}>global.css</code>.
          Scale continuously between viewport widths — no breakpoint jumps.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Class", "Size Range", "clamp() value", "Usage"].map(h => (
                  <th key={h} style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-muted)", padding: "0 16px 12px 0", textAlign: "left", borderBottom: "1px solid var(--color-border-subtle)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FLUID_SCALE.map(row => (
                <tr key={row.name} style={{ borderBottom: "1px solid var(--color-border-subtle)" }}>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-accent)", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                    .{row.name}
                  </td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-secondary)", whiteSpace: "nowrap" }}>
                    {row.range}
                  </td>
                  <td style={{ padding: "10px 16px 10px 0", fontFamily: "var(--font-eyebrow)", fontSize: "10px", color: "var(--color-text-muted)", whiteSpace: "nowrap" }}>
                    {row.clamp}
                  </td>
                  <td style={{ padding: "10px 0", fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>
                    {row.usage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
