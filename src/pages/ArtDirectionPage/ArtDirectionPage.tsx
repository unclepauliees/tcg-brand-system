import { EyebrowPill, Divider } from "../../components";

export default function ArtDirectionPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">07 — Art Direction</EyebrowPill>
        <h1
          style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 4.5rem)", letterSpacing: "-0.03em",
            color: "var(--color-text-primary)", margin: "0 0 16px", lineHeight: 1,
          }}
        >
          Art Direction
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Every visual decision should read as infrastructure — not decoration.
          Restraint is the signal. The image does the work the headline doesn't need to.
        </p>
      </section>

      {/* Photography */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Photography" className="mb-8" />
        <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-success)", marginBottom: "12px" }}>Select for</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                "Raw concrete surfaces with directional side-lighting",
                "Monochromatic palettes — single field of value",
                "High-contrast shadow plays on architectural forms",
                "Executive portraiture: direct gaze, controlled environment, no props",
                "Macro texture — grain, aggregate, surface variation",
                "Negative space that lets the subject breathe",
                "Images that look like they have a brief — intentional, not ambient",
              ].map(s => (
                <li key={s} style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.6, paddingLeft: "20px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-border-accent)", fontWeight: 900 }}>·</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-error)", marginBottom: "12px" }}>Never use</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                "Stock photo smiles, boardroom handshakes, laptop-on-desk scenes",
                "Colorized or duotone treatments not in the brand palette",
                "Busy, multi-subject editorial that competes with headline",
                "Heavily retouched images that lose texture and credibility",
                "Celebrity imagery without legal clearance and client alignment",
                "Anything that could appear in a generic SaaS marketing deck",
                "Images where the brand color isn't native to the scene",
              ].map(n => (
                <li key={n} style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.6, paddingLeft: "20px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-state-error)" }}>✗</span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Treatment rules */}
        <div className="mt-10">
          <p className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "12px" }}>Treatment Rules</p>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {[
              { rule: "Monochrome + single accent", detail: "Convert to black-and-white, then introduce brass or sage as a single accent element. Never two accent colors in one image." },
              { rule: "Grain, not noise", detail: "Film-like grain adds credibility. Digital noise does not. Apply via texture overlay at 8–15% opacity." },
              { rule: "Crop with authority", detail: "Tight crops on concrete texture or executive portraiture. Full-bleed. No floating images with drop shadows." },
              { rule: "No filters for character", detail: "Images are chosen for their inherent quality, not fixed in post. If the image needs a filter to work, find a different image." },
            ].map(t => (
              <div key={t.rule} className="p-5" style={{ backgroundColor: "var(--color-bg-surface)", borderTop: "2px solid var(--color-border-accent)" }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px", letterSpacing: "-0.01em", color: "var(--color-text-primary)", marginBottom: "8px" }}>
                  {t.rule}
                </p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  {t.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Iconography */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Iconography" className="mb-8" />
        <div className="grid gap-8" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, marginBottom: "20px" }}>
              Thin-line, geometric. Consistent 1.5px stroke width.
              Single-weight throughout — no filled icons in the same context as outlined ones.
              The existing slide icon set is the reference; maintain that vocabulary.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {[
                "Stroke weight: 1.5px at 24×24 grid",
                "Corner radius on rounded elements: 2px max",
                "No filled variants mixed with outlined",
                "No emoji substitutes under any circumstances",
                "Color: text-muted by default; text-accent for emphasis",
                "Minimum touch target: 44×44px (extend via padding)",
              ].map(r => (
                <li key={r} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "20px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--color-border-accent)" }}>·</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8" style={{ backgroundColor: "var(--color-bg-surface)" }}>
            {/* Icon specimen — SVG icons rendered inline at brand sizes */}
            <p className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>Icon specimens (system default: 1.5px stroke)</p>
            <div className="flex flex-wrap gap-6 items-center">
              {/* Arrow right */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Arrow right">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              {/* Arrow up-right */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Arrow up right">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
              {/* Plus */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Plus">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {/* Minus */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Minus">
                <path d="M5 12h14" />
              </svg>
              {/* External link */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="External link">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
              {/* Check */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Check">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {/* Close */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Close">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
              {/* Chevron down */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5" aria-label="Chevron down">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Motion */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "80px" }}
      >
        <Divider variant="line-dot-label" label="Motion Principles" className="mb-8" />
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, maxWidth: "52ch", marginBottom: "32px" }}>
          Motion is structural. Every animation must express a cause-effect relationship,
          not decorate. Think: concrete setting, not confetti falling.
        </p>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {[
            {
              principle: "Ease-out only",
              detail: "Enter: cubic-bezier(0,0,0.2,1). Exit: cubic-bezier(0.4,0,1,1). No spring, no bounce, no elastic. Concrete doesn't bounce.",
              token: "--motion-slow: 400ms cubic-bezier(0,0,0.2,1)",
            },
            {
              principle: "Weighted, not fast",
              detail: "Micro: 150ms. UI transitions: 250ms. Section entrances: 400ms. Nothing over 500ms except deliberate structural reveals.",
              token: "--motion-micro / --motion-base / --motion-slow",
            },
            {
              principle: "Reveal, not appear",
              detail: "Content enters from below (translateY 16px → 0) with fade. Like concrete being poured — directional, gravity-aware.",
              token: "transform + opacity only (no layout shift)",
            },
            {
              principle: "Reduced motion is mandatory",
              detail: "prefers-reduced-motion disables all non-essential animation. Content must be immediately legible without motion.",
              token: "@media (prefers-reduced-motion: reduce)",
            },
            {
              principle: "One animation per view",
              detail: "Maximum one entrance animation per viewport. Stagger only when list items naturally accumulate. No simultaneous fireworks.",
              token: "animation-delay stagger: 50–80ms per item",
            },
            {
              principle: "No decoration",
              detail: "Hover glow, rotating logos, particle effects, gradient animation — none of it. If it doesn't communicate information, it doesn't run.",
              token: "transform + opacity — prohibited: filter, background-position, width/height",
            },
          ].map(m => (
            <div
              key={m.principle}
              className="p-6 flex flex-col gap-3"
              style={{ border: "1px solid var(--color-border-subtle)", borderTop: "2px solid var(--color-border-subtle)" }}
            >
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px", letterSpacing: "-0.01em", color: "var(--color-text-primary)" }}>
                {m.principle}
              </span>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.65, margin: 0, flex: 1 }}>
                {m.detail}
              </p>
              <code style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", color: "var(--color-text-accent)", letterSpacing: "0.04em" }}>
                {m.token}
              </code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
