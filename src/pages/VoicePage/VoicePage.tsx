import { EyebrowPill, Divider } from "../../components";

const DO_DONTS = [
  {
    context: "Describing the agency model",
    wrong: "We leverage synergistic communications solutions to unlock brand value across stakeholder touchpoints.",
    right: "We operate as your executive team. Senior practitioners. Integrated strategy. One point of contact.",
    wrongNote: "Vendor-speak. No real claim made.",
    rightNote: "Plain declarative. Every word earns its place.",
  },
  {
    context: "Opening a new-business email",
    wrong: "Hi [Name], I hope this email finds you well. I wanted to reach out to explore potential partnership opportunities...",
    right: "Hi [Name] — I'll be brief. You need an agency that operates at the executive level without the overhead of a holding company. That's exactly what we built.",
    wrongNote: "Generic opener, passive, no pull.",
    rightNote: "Immediate. Specific. Treats them as a peer.",
  },
  {
    context: "Social — reacting to a news moment",
    wrong: "Great news that [Client] is in [Publication] today! Huge moment for the brand. #PR #Communications #Excited",
    right: "This is what earned authority looks like. [Client] in [Publication] — placed, not paid for.",
    wrongNote: "Marketing fluff. Could be any agency.",
    rightNote: "Specific claim. Reinforces the TCG model without naming it.",
  },
  {
    context: "Framing a crisis situation",
    wrong: "In these challenging times, it's important to leverage proactive stakeholder communications to manage the narrative.",
    right: "When reputational pressure hits, the structure you've built either holds or it doesn't. Here's how we build it to hold.",
    wrongNote: "Cliché, passive, vague.",
    rightNote: "Uses the concrete metaphor naturally. Authoritative.",
  },
  {
    context: "Thought leadership post (exec ghostwriting)",
    wrong: "I'm excited to share that our company has achieved significant growth metrics this quarter, demonstrating our robust market position.",
    right: "We grew 40% this year. Here's the three decisions that made that possible — and what we'd do differently.",
    wrongNote: "Passive, inflated, no conviction.",
    rightNote: "Declarative, specific, adds actual value to the reader.",
  },
];

const OWN = [
  "foundation", "cement", "build", "structural", "durable",
  "last", "authority", "earned", "senior", "stand", "lead",
  "cultural credibility", "positioned", "placed not paid",
];

const AVOID = [
  "synergy", "leverage", "unlock value", "stakeholder",
  "disrupt", "innovative", "best-in-class", "robust",
  "passionate", "excited to share", "in this space",
  "holistic", "360°", "authentic", "journey",
  "touch base", "circle back", "move the needle",
];

const CONTEXTS = [
  {
    context: "New-business pitch",
    tone: "Peer executive",
    approach: "Declarative, direct, specific. No preamble. Open with the most confident claim you can prove, then prove it.",
    example: "We've placed [Client] on the covers of [Publication] and [Publication] in the same year. We did it without a media tour.",
  },
  {
    context: "Crisis communications",
    tone: "Structural confidence",
    approach: "Calm, sequential, zero hedging. No 'challenging times'. State the situation, state the principle, state the action.",
    example: "What you do in the next 72 hours determines the headline in six months. Here's the decision tree.",
  },
  {
    context: "Social / LinkedIn",
    tone: "Culturally fluent",
    approach: "Short. Active. Opinionated. The antithesis construction works well — 'We don't X, we Y.' No celebration posts without a real point.",
    example: "Most PR is visibility. We're building credibility. Different deliverable.",
  },
  {
    context: "Executive thought leadership",
    tone: "Plain-spoken authority",
    approach: "Write like a CEO who's done it, not a consultant who's observed it. Specific numbers, specific decisions, specific outcomes.",
    example: "We made three bets in 2023 that most agencies wouldn't take. Two paid off. Here's what we learned from the third.",
  },
  {
    context: "Client-facing strategy memo",
    tone: "Senior, operational",
    approach: "Structured like a brief, not a presentation. Lead with the recommendation. Support with evidence. No decorative framing.",
    example: "Recommendation: redirect 30% of paid budget to earned strategy over Q2-Q3. Rationale follows.",
  },
];

export default function VoicePage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">06 — Voice & Tone</EyebrowPill>
        <h1
          style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 4.5rem)", letterSpacing: "-0.03em",
            color: "var(--color-text-primary)", margin: "0 0 16px", lineHeight: 1,
          }}
        >
          Verbal Identity
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Every word TCG publishes is a proof-of-concept of the PR it delivers.
          The voice is the product. Codified below.
        </p>
      </section>

      {/* Voice attributes */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Voice Attributes" className="mb-8" />
        <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          {[
            { attr: "Authoritative", def: "Speaks from earned position, not claimed title. Makes the specific claim, then proves it." },
            { attr: "Senior", def: "Peer-to-peer with CMOs and CEOs. Zero condescension upward or downward." },
            { attr: "Plain-spoken", def: "No industry jargon. No MBA vocabulary. If it can't be said plainly, the thinking isn't done." },
            { attr: "Structurally confident", def: "Short declaratives. Subject-verb-object. The sentence structure IS the confidence." },
            { attr: "Culturally fluent", def: "Aware of the cultural moment without performing awareness. References land because they're earned, not inserted." },
            { attr: "Zero fluff", def: "Every word earns its place. If removing it doesn't change the meaning — remove it." },
          ].map(v => (
            <div
              key={v.attr}
              className="p-6 flex flex-col gap-3"
              style={{ border: "1px solid var(--color-border-subtle)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)", fontWeight: 900,
                  fontSize: "18px", letterSpacing: "-0.02em",
                  color: "var(--color-text-accent)",
                }}
              >
                {v.attr}
              </span>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.65, margin: 0 }}>
                {v.def}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature constructions */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Signature Constructions" className="mb-8" />
        <div className="flex flex-col gap-4">
          {[
            { name: "The Antithesis", pattern: "We don't [X], we [Y].", example: "We don't chase noise, we build brands that last." },
            { name: "The Short Declarative", pattern: "[Subject]. [Claim]. [Evidence].", example: "Senior-led. Full service. No hand-offs." },
            { name: "The Concrete Metaphor", pattern: "Use construction/material vocabulary precisely.", example: "This is the foundation your next decade of communications builds on." },
            { name: "The Earned Proof", pattern: "State outcome → state the 'without' that makes it significant.", example: "Three cover placements in Q1. Without a media tour." },
          ].map(c => (
            <div
              key={c.name}
              className="p-6"
              style={{ backgroundColor: "var(--color-bg-surface)", borderLeft: "3px solid var(--color-border-accent)" }}
            >
              <div className="flex flex-col gap-2">
                <span className="text-eyebrow" style={{ color: "var(--color-text-muted)" }}>{c.name}</span>
                <span style={{ fontFamily: "var(--font-eyebrow)", fontSize: "11px", color: "var(--color-text-accent)", letterSpacing: "0.06em" }}>
                  Pattern: {c.pattern}
                </span>
                <blockquote
                  style={{
                    fontFamily: "var(--font-display)", fontWeight: 900,
                    fontSize: "clamp(1rem, 2vw, 1.5rem)",
                    letterSpacing: "-0.02em", color: "var(--color-text-primary)",
                    lineHeight: 1.2, margin: "4px 0 0",
                  }}
                >
                  "{c.example}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rewritten do/don'ts */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Rewrites — Before / After" className="mb-8" />
        <div className="flex flex-col gap-px" style={{ border: "1px solid var(--color-border-subtle)" }}>
          {DO_DONTS.map((d, i) => (
            <div
              key={i}
              className="grid"
              style={{ gridTemplateColumns: "1fr 1fr", borderBottom: i < DO_DONTS.length - 1 ? "1px solid var(--color-border-subtle)" : "none" }}
            >
              {/* Wrong */}
              <div
                className="p-6 flex flex-col gap-2"
                style={{ borderRight: "1px solid var(--color-border-subtle)", backgroundColor: "rgba(192,57,43,0.04)" }}
              >
                <span className="text-eyebrow" style={{ color: "var(--color-state-error)" }}>✗ Before — {d.context}</span>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.65, fontStyle: "italic", margin: 0 }}>
                  "{d.wrong}"
                </p>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>
                  {d.wrongNote}
                </span>
              </div>
              {/* Right */}
              <div
                className="p-6 flex flex-col gap-2"
                style={{ backgroundColor: "rgba(74,124,89,0.04)" }}
              >
                <span className="text-eyebrow" style={{ color: "var(--color-state-success)" }}>✓ After</span>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-primary)", lineHeight: 1.65, margin: 0 }}>
                  "{d.right}"
                </p>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>
                  {d.rightNote}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vocabulary */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <Divider variant="line-dot-label" label="Vocabulary" className="mb-8" />
        <div className="grid gap-10" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-success)", marginBottom: "16px" }}>Words we own</p>
            <div className="flex flex-wrap gap-2">
              {OWN.map(w => (
                <span
                  key={w}
                  style={{
                    border: "1px solid var(--color-border-sage)",
                    borderRadius: "999px",
                    padding: "5px 14px",
                    fontFamily: "var(--font-eyebrow)",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-bg-sage)",
                  }}
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-eyebrow" style={{ color: "var(--color-state-error)", marginBottom: "16px" }}>Words we kill</p>
            <div className="flex flex-wrap gap-2">
              {AVOID.map(w => (
                <span
                  key={w}
                  style={{
                    border: "1px solid rgba(192,57,43,0.3)",
                    borderRadius: "999px",
                    padding: "5px 14px",
                    fontFamily: "var(--font-eyebrow)",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-state-error)",
                    opacity: 0.7,
                    textDecoration: "line-through",
                    textDecorationColor: "var(--color-state-error)",
                  }}
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Context-by-context */}
      <section
        className="section-container"
        style={{ paddingTop: "60px", paddingBottom: "80px" }}
      >
        <Divider variant="line-dot-label" label="Tone by Context" className="mb-8" />
        <div className="flex flex-col gap-0">
          {CONTEXTS.map((c, i) => (
            <div
              key={c.context}
              className="py-8"
              style={{ borderBottom: i < CONTEXTS.length - 1 ? "1px solid var(--color-border-subtle)" : "none" }}
            >
              <div className="grid gap-6" style={{ gridTemplateColumns: "200px 1fr" }}>
                <div>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "15px", color: "var(--color-text-primary)", letterSpacing: "-0.01em", display: "block", marginBottom: "4px" }}>
                    {c.context}
                  </span>
                  <span style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-text-accent)" }}>
                    {c.tone}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.65, margin: 0 }}>
                    {c.approach}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)", fontSize: "14px",
                      color: "var(--color-text-primary)", lineHeight: 1.65,
                      margin: 0, fontStyle: "italic",
                      borderLeft: "2px solid var(--color-border-accent)",
                      paddingLeft: "16px",
                    }}
                  >
                    "{c.example}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
