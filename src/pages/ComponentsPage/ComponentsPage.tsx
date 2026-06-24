import { useState } from "react";
import {
  EyebrowPill, HeroLockup, StatBlock, RippleDiagram,
  CapabilityCard, TieredLabelRow, InfoPanel, Button, Divider,
} from "../../components";

function ComponentSection({
  id,
  eyebrow,
  title,
  description,
  anatomy,
  dos,
  donts,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  anatomy?: string[];
  dos?: string[];
  donts?: string[];
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      style={{ borderBottom: "1px solid var(--color-border-subtle)", paddingBottom: "80px", marginBottom: "0" }}
    >
      <div
        className="section-container"
        style={{ paddingTop: "64px" }}
      >
        <div className="flex items-center gap-4 mb-6">
          <EyebrowPill>{eyebrow}</EyebrowPill>
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            letterSpacing: "-0.025em",
            color: "var(--color-text-primary)",
            margin: "0 0 12px",
          }}
        >
          {title}
        </h2>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, maxWidth: "52ch", marginBottom: "40px" }}>
          {description}
        </p>

        {/* Live preview */}
        <div
          className="component-preview p-10 mb-6 flex flex-wrap items-center justify-center gap-8"
          style={{ backgroundColor: "var(--color-bg-surface)", border: "1px solid var(--color-border-subtle)", minHeight: "160px" }}
        >
          {children}
        </div>

        {/* Anatomy + do/don't */}
        {(anatomy || dos || donts) && (
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
            {anatomy && (
              <div>
                <p className="text-eyebrow" style={{ color: "var(--color-text-muted)", marginBottom: "10px" }}>Anatomy</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                  {anatomy.map(a => (
                    <li key={a} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--color-border-accent)" }}>·</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {dos && (
              <div>
                <p className="text-eyebrow" style={{ color: "var(--color-state-success)", marginBottom: "10px" }}>Do</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                  {dos.map(d => (
                    <li key={d} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--color-state-success)" }}>—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {donts && (
              <div>
                <p className="text-eyebrow" style={{ color: "var(--color-state-error)", marginBottom: "10px" }}>Don't</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                  {donts.map(d => (
                    <li key={d} style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--color-text-secondary)", lineHeight: 1.5, paddingLeft: "16px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--color-state-error)" }}>—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ComponentsPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">04 — Components</EyebrowPill>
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
          Component Library
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Every component is a semantic token consumer. Zero hardcoded values.
          Live previews below — what you see is what the system produces.
        </p>
      </section>

      {/* EyebrowPill */}
      <ComponentSection
        id="eyebrow-pill"
        eyebrow="Primitive"
        title="Eyebrow Pill"
        description="Outlined oval section label. A brand signature — the primary wayfinding device and context setter. Appears above headings to define register before the headline lands."
        anatomy={["Oval border (1.5px solid)", "Uppercase mono label", "Three color variants: default, accent (brass), sage", "Pill radius (999px) — the only rounded element in the system"]}
        dos={["Use as the first element before a section heading", "Keep text concise: 1–4 words, always uppercase", "Accent variant only for primary brand moments"]}
        donts={["Use for navigation or interactive elements", "Mix variants within one section", "Add icons inside the pill"]}
      >
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <EyebrowPill>Agency</EyebrowPill>
          <EyebrowPill variant="accent">PR 4.0</EyebrowPill>
          <EyebrowPill variant="sage">Culture</EyebrowPill>
        </div>
      </ComponentSection>

      {/* HeroLockup */}
      <ComponentSection
        id="hero-lockup"
        eyebrow="Brand Signature"
        title="Hero Lockup"
        description="The heavy/light weight contrast is the wordmark DNA. This component encodes it — prefix (light), heavy word, light word, rule-dot motif. Never recreate manually."
        anatomy={["Prefix: Display Light, small, de-emphasised", "Heavy word: Display Black, max tracking compression", "Light word: Display Light, tonal variation", "Rule-dot: 48px brass line + 6px brass circle"]}
        dos={["Always use <HeroLockup> — never recreate", "Pair with EyebrowPill above and body copy below", "showRule={true} by default — omit only if layout is very tight"]}
        donts={["Set both words at the same weight", "Add gradient, glow, or shadow to the wordmark", "Place on non-brand backgrounds without design review"]}
      >
        <HeroLockup prefix="the" heavy="CONCRETE" light="GROUP" size="lg" />
      </ComponentSection>

      {/* StatBlock */}
      <ComponentSection
        id="stat-block"
        eyebrow="Proof"
        title="Stat Block"
        description="Big number + label + supporting line. The proof-of-work primitive. Values use tabular figures to prevent layout shift. Stat values are PLACEHOLDER — replace with confirmed TCG data."
        anatomy={["Value: Archivo Black, brass color, tabular-nums", "Label: Eyebrow style, uppercase, primary text", "Supporting: Body, muted, max 24ch"]}
        dos={["Use placeholder [XX] syntax until values are confirmed", "Group 2–4 stats in a grid — never just one", "Stat values must be verifiable — no invented numbers"]}
        donts={["Fabricate statistics", "Use stat blocks for qualitative claims", "Stack more than two lines of supporting text"]}
      >
        <div className="flex flex-wrap gap-12 items-start justify-center">
          <StatBlock value="[XX]+" label="Years Senior-Led" supporting="No juniors. No handoffs." />
          <StatBlock value="[XX]" label="Premium Brands" supporting="Luxury, spirits, technology." size="large" />
          <StatBlock value="PR 4.0" label="The Model" size="inline" />
        </div>
      </ComponentSection>

      {/* RippleDiagram */}
      <ComponentSection
        id="ripple-diagram"
        eyebrow="Model"
        title="Ripple Diagram"
        description="Concentric ring visualisation of the PR 4.0 culture-travel model. Brand at center → PR → Culture. Each ring labelled. Used in strategy decks and credentials."
        anatomy={["Rings: concentric circles, outer-in ring count configurable", "Center: filled brass circle with label", "Ring labels: eyebrow style, positioned at top of each ring", "Colors: brass (inner) → sage (mid) → default (outer)"]}
        dos={["Use for strategy explanation — not decoration", "3 rings is the standard; 5-ring variant for detailed breakdowns", "Always include aria-label for accessibility"]}
        donts={["Add motion to rings without reduced-motion support", "Use as a pie chart substitute — it is not a data viz", "Remove the center label"]}
      >
        <RippleDiagram size="md" />
      </ComponentSection>

      {/* TieredLabelRow */}
      <ComponentSection
        id="tiered-label-row"
        eyebrow="Process"
        title="Tiered Label Row"
        description="Horizontal flow of labelled pills with connector arrows. Represents process stages, influence tiers, or platform journeys. From the deck: Social → Trend, Creators → Influence."
        anatomy={["Pill: oval border, label + optional sublabel", "Connector: 16px arrow SVG in border-default color", "Three variants match EyebrowPill: accent, sage, default"]}
        dos={["3–5 items maximum per row", "Use connector arrows to show directionality", "Match pill variant to the stage's importance"]}
        donts={["Use for navigation", "Mix connector styles within one row", "Use without a heading explaining what the tiers represent"]}
      >
        <TieredLabelRow
          tiers={[
            { label: "Social",    sublabel: "Platform",  variant: "default" },
            { label: "Trend",     sublabel: "Earned",    variant: "sage" },
            { label: "Culture",   sublabel: "Movement",  variant: "accent" },
          ]}
        />
      </ComponentSection>

      {/* CapabilityCard */}
      <ComponentSection
        id="capability-card"
        eyebrow="Card"
        title="Capability Card"
        description="Two variants: bordered (transparent bg, structural line) and glass-dark (surface bg, subtle border). Used for service listings, team profiles, and credentials."
        anatomy={["Eyebrow: optional, muted mono label", "Title: Display Black, compressed tracking", "Body: body font, 14px, secondary color", "Accent corner: 3px brass strip on hover (bordered variant)", "Zero border-radius — the system has no rounding except pills"]}
        dos={["Use bordered for light-weight item grids", "Use glass-dark for feature callouts with more visual weight", "Keep body copy under 3 lines"]}
        donts={["Mix bordered and glass-dark in the same grid", "Add background images", "Set more than one card as 'primary' per page"]}
      >
        <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr", maxWidth: "600px", width: "100%" }}>
          <CapabilityCard
            eyebrow="PR"
            title="Earned Media"
            body="Strategic narrative placement in publications that move markets and minds."
          />
          <CapabilityCard
            eyebrow="Strategy"
            title="Executive Positioning"
            body="Cementing your leadership as the authoritative voice in your category."
            variant="glass-dark"
          />
        </div>
      </ComponentSection>

      {/* InfoPanel */}
      <ComponentSection
        id="info-panel"
        eyebrow="Panel"
        title="Info Panel"
        description="Two variants: dark-glass (default, surface bg) and off-white (invert section panel). Used for callouts, explainers, and featured content blocks."
        anatomy={["Eyebrow: optional mono label", "Title: Display Black, fluid size", "Body: body font, 15px, secondary or on-invert color", "Border: subtle hairline, no radius"]}
        dos={["Use for content that needs more visual weight than body copy", "off-white variant only inside section-invert sections"]}
        donts={["Nest panels inside panels", "Use glass-dark on a light background"]}
      >
        <div className="flex flex-col gap-4" style={{ maxWidth: "480px", width: "100%" }}>
          <InfoPanel eyebrow="Model" title="PR 4.0">
            <p>Brands that take a stand and lead culture — not brands that react to it. We engineer the path from earned media to cultural movement.</p>
          </InfoPanel>
          <InfoPanel variant="off-white" eyebrow="Approach" title="Senior talent. Full stop.">
            <p style={{ color: "var(--color-text-on-invert)" }}>The people in the pitch room are the people on your account. No bait-and-switch.</p>
          </InfoPanel>
        </div>
      </ComponentSection>

      {/* Button */}
      <ComponentSection
        id="button"
        eyebrow="Interaction"
        title="Button"
        description="Four variants, three sizes. All use eyebrow font and uppercase tracking — consistent with the system's typographic voice. Zero border-radius."
        anatomy={["Font: Eyebrow (Space Mono stand-in), uppercase, 0.12em tracking", "Primary: brass fill, black text, brass border", "Secondary: transparent, white text, strong border", "Ghost: transparent, muted text, no border", "Text: no container, brass text, body font, arrow affordance", "Loading: spinner + disabled state"]}
        dos={["Primary CTA: one per page section maximum", "Minimum size md (44px height) for all interactive contexts", "Disable and show spinner during async operations"]}
        donts={["Use primary button for secondary/tertiary actions", "Add icons that aren't arrows or directional marks", "Use ghost button as the only action in a section"]}
      >
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <Button variant="primary">Build With Us</Button>
          <Button variant="secondary">See Our Work</Button>
          <Button variant="ghost">Learn More</Button>
          <Button variant="text">
            View All →
          </Button>
          <Button
            variant="primary"
            loading={loading}
            onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
          >
            {loading ? "" : "Submit"}
          </Button>
        </div>
      </ComponentSection>

      {/* Divider */}
      <ComponentSection
        id="divider"
        eyebrow="Wayfinding"
        title="Divider"
        description="Three variants: plain line, line-dot (brass accent), line-dot-label. The rule-dot is the brand's punctuation mark — use it to introduce sections."
        anatomy={["Line: 1px solid, border-subtle color", "Line-dot: 1.5px brass line + 6px filled brass dot", "Line-dot-label: line + dot + eyebrow label text"]}
        dos={["line-dot-label to open sub-sections within a page section", "Plain line for list separators and table rows", "Ensure adequate vertical space above and below"]}
        donts={["Use line-dot as a decorative bullet point", "Stack multiple dividers consecutively", "Use line-dot inside cards"]}
      >
        <div className="flex flex-col gap-8" style={{ width: "100%", maxWidth: "480px" }}>
          <Divider />
          <Divider variant="line-dot" />
          <Divider variant="line-dot-label" label="Section Label" />
        </div>
      </ComponentSection>
    </div>
  );
}
