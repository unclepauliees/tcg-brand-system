import { HeroLockup, EyebrowPill, StatBlock, Divider } from "../../components";

const PROOF_STATS = [
  { value: "[XX]+", label: "Years Senior-Led", supporting: "No junior teams. No hand-offs." },
  { value: "[XX]",  label: "Premium Brands", supporting: "Luxury, spirits, technology, mobility." },
  { value: "PR 4.0", label: "The Model", supporting: "Brands that lead culture. Not chase it." },
];

const PILLARS = [
  {
    eyebrow: "Foundation",
    title: "We build, not chase.",
    body: "Every engagement begins with structural integrity. We map the architecture before we lay a single brick of communications strategy.",
  },
  {
    eyebrow: "Durability",
    title: "Senior talent. Full stop.",
    body: "Our model deploys executive-level practitioners — not account coordinators with a VP title on the org chart. You get the people you met in the pitch room.",
  },
  {
    eyebrow: "Culture",
    title: "Leadership, not participation.",
    body: "PR 4.0 means your brand travels from earned media to trend to cultural currency. We engineer that path rather than reacting to it.",
  },
];

export default function FoundationPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>

      {/* Hero section */}
      <section
        className="section-container"
        style={{
          paddingTop: "clamp(24px, 7vw, 140px)",
          paddingBottom: "clamp(24px, 6vw, 100px)",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <EyebrowPill variant="accent" className="mb-4 lg:mb-8">Brand System — Foundation</EyebrowPill>

        <HeroLockup
          prefix="the"
          heavy="CONCRETE"
          light="GROUP"
          size="xl"
          className="mb-6 lg:mb-12"
        />

        <p
          className="text-body-lg"
          style={{
            color: "var(--color-text-secondary)",
            maxWidth: "52ch",
          }}
        >
          A senior-led, full-service communications agency. We don't chase noise — we build
          brands that last. This system is the operating infrastructure behind that promise.
        </p>
      </section>

      {/* Proof stats */}
      <section
        className="section-container"
        style={{
          paddingTop: "clamp(32px, 5vw, 96px)",
          paddingBottom: "clamp(32px, 5vw, 96px)",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <EyebrowPill className="mb-6 lg:mb-10">Proof</EyebrowPill>
        <div
          className="grid gap-8"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
        >
          {PROOF_STATS.map((s, i) => (
            <StatBlock key={i} value={s.value} label={s.label} supporting={s.supporting} />
          ))}
        </div>
      </section>

      {/* Strategic pillars */}
      <section
        className="section-container"
        style={{
          paddingTop: "clamp(32px, 5vw, 96px)",
          paddingBottom: "clamp(32px, 5vw, 96px)",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <EyebrowPill className="mb-10">Strategic Pillars</EyebrowPill>
        <div className="grid gap-px" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", border: "1px solid var(--color-border-subtle)" }}>
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="p-6 lg:p-8 flex flex-col gap-4"
              style={{
                borderRight: i < PILLARS.length - 1 ? "1px solid var(--color-border-subtle)" : "none",
                backgroundColor: "var(--color-bg-base)",
              }}
            >
              <span className="text-eyebrow" style={{ color: "var(--color-text-muted)" }}>
                {p.eyebrow}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  fontSize: "clamp(1.1rem, 4vw, 1.6rem)",
                  letterSpacing: "-0.02em",
                  color: "var(--color-text-primary)",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                {p.title}
              </h3>
              <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", lineHeight: 1.65, margin: 0 }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Positioning statement */}
      <section
        className="section-container"
        style={{
          paddingTop: "clamp(40px, 6vw, 120px)",
          paddingBottom: "clamp(32px, 3vw, 56px)",
        }}
      >
        <div style={{ maxWidth: "800px" }}>
          <div className="rule-dot mb-6" aria-hidden="true" />
          <blockquote
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            "We don't chase noise,
            <br />
            we build brands that last."
          </blockquote>
          <p
            style={{
              fontFamily: "var(--font-eyebrow)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-text-muted)",
              marginTop: "24px",
            }}
          >
            The Concrete Group — Master Idea
          </p>
        </div>
      </section>

      {/* System notes */}
      <section
        className="section-container"
        style={{
          paddingTop: "24px",
          paddingBottom: "60px",
          borderTop: "1px solid var(--color-border-subtle)",
        }}
      >
        <Divider variant="line-dot-label" label="System Notes" className="mb-6" />
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
        >
          {[
            { text: "✓ Brand hex values CONFIRMED — v1.0 final palette locked. brass #C49A3C · ground #1C1C1A.", status: "success" },
            { text: "⚠ Font families are STAND-INS — swap in licensed faces via src/styles/global.css.", status: "warning" },
            { text: "⚠ Logo slot reserved — supply official SVG; do not generate artwork.", status: "warning" },
            { text: "⚠ Stat values marked [XX] — replace with confirmed TCG figures.", status: "warning" },
          ].map((note, i) => (
            <p
              key={i}
              style={{
                fontFamily: "var(--font-eyebrow)",
                fontSize: "10px",
                letterSpacing: "0.08em",
                color: note.status === "success" ? "var(--color-state-success)" : "var(--color-state-warning)",
                lineHeight: 1.6,
              }}
            >
              {note.text}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
