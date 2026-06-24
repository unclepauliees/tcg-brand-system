import { EyebrowPill, Divider, Button } from "../../components";

// ─── 1. Pitch Deck Title Layout ───────────────────────────────────────────────
function DeckTitle() {
  return (
    <div
      style={{
        backgroundColor: "var(--color-bg-base)",
        border: "1px solid var(--color-border-subtle)",
        aspectRatio: "16/9",
        padding: "clamp(24px, 4vw, 64px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        maxWidth: "800px",
        width: "100%",
      }}
      role="img"
      aria-label="Pitch deck title slide"
    >
      <div className="flex items-center justify-between">
        <div style={{ fontFamily: "var(--font-display)", lineHeight: 1 }}>
          <span style={{ fontWeight: 300, fontSize: "10px", color: "var(--color-text-muted)", letterSpacing: "0.04em", display: "block" }}>the</span>
          <span style={{ fontWeight: 900, fontSize: "18px", color: "var(--color-text-primary)", letterSpacing: "-0.03em" }}>CONCRETE</span>
          <span style={{ fontWeight: 300, fontSize: "14px", color: "var(--color-text-secondary)", letterSpacing: "-0.01em", display: "block" }}>GROUP</span>
        </div>
        <span className="text-eyebrow" style={{ color: "var(--color-text-muted)", fontSize: "9px" }}>CONFIDENTIAL</span>
      </div>

      <div>
        <EyebrowPill variant="accent" className="mb-4" style={{ fontSize: "9px", padding: "4px 12px" }}>
          New Business Credentials
        </EyebrowPill>
        <h2
          style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(1.5rem, 4vw, 3.5rem)", letterSpacing: "-0.04em",
            color: "var(--color-text-primary)", lineHeight: 1, margin: "0 0 8px",
          }}
        >
          We Build Brands
          <br />
          <span style={{ fontWeight: 300, color: "var(--color-text-secondary)" }}>That Last.</span>
        </h2>
        <div className="flex items-center gap-2 mt-4" aria-hidden="true">
          <div style={{ width: "36px", height: "1.5px", backgroundColor: "var(--color-border-accent)" }} />
          <div style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", color: "var(--color-text-muted)" }}>
          Prepared for [CLIENT NAME] — [DATE]
        </p>
        <span className="text-eyebrow" style={{ color: "var(--color-text-muted)", fontSize: "9px" }}>01 / [XX]</span>
      </div>
    </div>
  );
}

// ─── 2. Social Post Template Set ──────────────────────────────────────────────
function SocialPost({ type }: { type: "stat" | "quote" | "announce" }) {
  const square: React.CSSProperties = {
    aspectRatio: "1/1",
    width: "240px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "24px",
    border: "1px solid var(--color-border-subtle)",
  };

  if (type === "stat") {
    return (
      <div style={{ ...square, backgroundColor: "var(--color-bg-base)" }} role="img" aria-label="Social stat post">
        <EyebrowPill style={{ fontSize: "8px", padding: "3px 10px" }}>PR 4.0</EyebrowPill>
        <div>
          <span className="text-stat" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", color: "var(--color-text-accent)" }}>
            [XX]+
          </span>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "13px", letterSpacing: "-0.02em", color: "var(--color-text-primary)", margin: "4px 0 0", lineHeight: 1.2 }}>
            premium brands<br />
            <span style={{ fontWeight: 300, color: "var(--color-text-secondary)" }}>built from the ground up.</span>
          </p>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 900, color: "var(--color-text-muted)", letterSpacing: "-0.01em" }}>
          the CONCRETE GROUP
        </div>
      </div>
    );
  }

  if (type === "quote") {
    return (
      <div style={{ ...square, backgroundColor: "var(--color-bg-accent)" }} role="img" aria-label="Social quote post">
        <div style={{ width: "24px", height: "1.5px", backgroundColor: "var(--color-text-on-accent)" }} />
        <blockquote style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "14px", letterSpacing: "-0.02em", color: "var(--color-text-on-accent)", lineHeight: 1.2, margin: 0 }}>
          "We don't chase noise. We build brands that last."
        </blockquote>
        <div style={{ fontFamily: "var(--font-eyebrow)", fontSize: "8px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(15,15,13,0.6)" }}>
          The Concrete Group
        </div>
      </div>
    );
  }

  // announce
  return (
    <div style={{ ...square, backgroundColor: "var(--color-bg-surface)" }} role="img" aria-label="Social announcement post">
      <EyebrowPill variant="sage" style={{ fontSize: "8px", padding: "3px 10px" }}>Announcement</EyebrowPill>
      <div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-secondary)", lineHeight: 1.6, margin: "0 0 8px" }}>
          [CLIENT] in [PUBLICATION]. Placed, not paid for. This is what earned authority looks like.
        </p>
        <div className="flex items-center gap-2" aria-hidden="true">
          <div style={{ width: "20px", height: "1px", backgroundColor: "var(--color-border-accent)" }} />
          <div style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "10px", fontWeight: 900, color: "var(--color-text-muted)", letterSpacing: "-0.01em" }}>
        the CONCRETE GROUP
      </div>
    </div>
  );
}

// ─── 3. Email Signature ───────────────────────────────────────────────────────
function EmailSignature() {
  return (
    <div
      style={{
        backgroundColor: "var(--color-bg-surface)",
        border: "1px solid var(--color-border-subtle)",
        padding: "24px",
        maxWidth: "480px",
        width: "100%",
        fontFamily: "var(--font-body)",
      }}
    >
      <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "16px", letterSpacing: "-0.02em", color: "var(--color-text-primary)", marginBottom: "2px" }}>
          [First Last]
        </div>
        <div style={{ fontFamily: "var(--font-eyebrow)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-accent)", marginBottom: "6px" }}>
          [Title] — The Concrete Group
        </div>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "var(--color-text-muted)" }}>
          <span>[email@theconcretegroup.com]</span>
          <span>·</span>
          <span>[+1 XXX XXX XXXX]</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}>
        <div style={{ fontFamily: "var(--font-display)", lineHeight: 1.05 }}>
          <div style={{ fontWeight: 300, fontSize: "8px", color: "var(--color-text-muted)", letterSpacing: "0.04em" }}>the</div>
          <div style={{ fontWeight: 900, fontSize: "14px", color: "var(--color-text-primary)", letterSpacing: "-0.03em" }}>CONCRETE</div>
          <div style={{ fontWeight: 300, fontSize: "11px", color: "var(--color-text-secondary)", letterSpacing: "-0.01em" }}>GROUP</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", paddingBottom: "2px" }}>
          <div style={{ width: "20px", height: "1px", backgroundColor: "var(--color-border-accent)" }} />
          <div style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
        </div>
        <span style={{ fontFamily: "var(--font-eyebrow)", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-text-muted)", paddingBottom: "2px" }}>
          We Build Brands That Last
        </span>
      </div>
    </div>
  );
}

// ─── 4. Proposal Header ───────────────────────────────────────────────────────
function ProposalHeader() {
  return (
    <div
      style={{
        backgroundColor: "var(--color-bg-base)",
        border: "1px solid var(--color-border-subtle)",
        padding: "clamp(24px, 4vw, 48px)",
        maxWidth: "680px",
        width: "100%",
      }}
    >
      <div className="flex items-start justify-between mb-8">
        <div style={{ fontFamily: "var(--font-display)", lineHeight: 1.05 }}>
          <div style={{ fontWeight: 300, fontSize: "9px", color: "var(--color-text-muted)", letterSpacing: "0.04em" }}>the</div>
          <div style={{ fontWeight: 900, fontSize: "16px", color: "var(--color-text-primary)", letterSpacing: "-0.03em" }}>CONCRETE</div>
          <div style={{ fontWeight: 300, fontSize: "12px", color: "var(--color-text-secondary)", letterSpacing: "-0.01em" }}>GROUP</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="text-eyebrow" style={{ color: "var(--color-text-muted)", fontSize: "9px", marginBottom: "2px" }}>Proposal</div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-secondary)" }}>[Date]</div>
        </div>
      </div>

      <Divider style={{ marginBottom: "24px" }} />

      <EyebrowPill variant="accent" className="mb-4" style={{ fontSize: "9px", padding: "4px 12px" }}>Prepared for [CLIENT]</EyebrowPill>

      <h1
        style={{
          fontFamily: "var(--font-display)", fontWeight: 900,
          fontSize: "clamp(1.5rem, 4vw, 3rem)", letterSpacing: "-0.04em",
          color: "var(--color-text-primary)", lineHeight: 1.05, margin: "0 0 16px",
        }}
      >
        Communications Strategy
        <br />
        <span style={{ fontWeight: 300, color: "var(--color-text-secondary)" }}>for [CLIENT NAME]</span>
      </h1>

      <div className="flex items-center gap-2 mb-6" aria-hidden="true">
        <div style={{ width: "32px", height: "1.5px", backgroundColor: "var(--color-border-accent)" }} />
        <div style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
      </div>

      <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.7, margin: 0 }}>
        This proposal outlines a senior-led communications program designed to cement [CLIENT NAME]
        as the definitive authority in [CATEGORY]. Every recommendation is built on the same
        principle: structure first, velocity second.
      </p>
    </div>
  );
}

// ─── 5. Web Hero ──────────────────────────────────────────────────────────────
function WebHero() {
  return (
    <div
      style={{
        backgroundColor: "var(--color-bg-base)",
        border: "1px solid var(--color-border-subtle)",
        width: "100%",
        maxWidth: "900px",
        minHeight: "480px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "clamp(32px, 5vw, 64px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative grid lines */}
      {[25, 50, 75].map(pos => (
        <div
          key={pos}
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0, bottom: 0,
            left: `${pos}%`,
            width: "1px",
            backgroundColor: "var(--color-border-subtle)",
            opacity: 0.4,
          }}
        />
      ))}

      {/* Top bar */}
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0,
          padding: "20px clamp(32px, 5vw, 64px)",
          borderBottom: "1px solid var(--color-border-subtle)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          zIndex: 1,
        }}
      >
        <div style={{ fontFamily: "var(--font-display)", lineHeight: 1 }}>
          <span style={{ fontWeight: 900, fontSize: "14px", color: "var(--color-text-primary)", letterSpacing: "-0.03em" }}>CONCRETE</span>
          <span style={{ fontWeight: 300, fontSize: "11px", color: "var(--color-text-secondary)", letterSpacing: "-0.01em" }}> GROUP</span>
        </div>
        <nav style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          {["Agency", "Work", "Approach", "Contact"].map(item => (
            <span key={item} style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--color-text-muted)" }}>
              {item}
            </span>
          ))}
        </nav>
      </div>

      {/* Hero content */}
      <div style={{ zIndex: 1 }}>
        <EyebrowPill variant="accent" className="mb-6">PR 4.0 — Senior-Led</EyebrowPill>

        <div style={{ fontFamily: "var(--font-display)", lineHeight: 1 }}>
          <div style={{ fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 2rem)", color: "var(--color-text-secondary)", letterSpacing: "0.02em", marginBottom: "4px" }}>
            we don't chase noise —
          </div>
          <div style={{ fontWeight: 900, fontSize: "clamp(2.5rem, 7vw, 7rem)", color: "var(--color-text-primary)", letterSpacing: "-0.04em", lineHeight: 0.95 }}>
            WE BUILD
          </div>
          <div style={{ fontWeight: 900, fontSize: "clamp(2.5rem, 7vw, 7rem)", color: "var(--color-text-accent)", letterSpacing: "-0.04em", lineHeight: 0.95 }}>
            BRANDS
          </div>
          <div style={{ fontWeight: 300, fontSize: "clamp(1.5rem, 4vw, 4rem)", color: "var(--color-text-secondary)", letterSpacing: "-0.01em", lineHeight: 1.05 }}>
            that last.
          </div>
        </div>

        <div className="flex items-center gap-2 my-6" aria-hidden="true">
          <div style={{ width: "48px", height: "1.5px", backgroundColor: "var(--color-border-accent)" }} />
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--color-bg-accent)" }} />
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <Button variant="primary" size="lg">Build With Us</Button>
          <Button variant="text">See Our Work →</Button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ApplicationsPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg-base)", minHeight: "100vh" }}>
      <section
        className="section-container"
        style={{ paddingTop: "clamp(24px, 6vw, 100px)", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}
      >
        <EyebrowPill variant="accent" className="mb-8">08 — Applications</EyebrowPill>
        <h1
          style={{
            fontFamily: "var(--font-display)", fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 4.5rem)", letterSpacing: "-0.03em",
            color: "var(--color-text-primary)", margin: "0 0 16px", lineHeight: 1,
          }}
        >
          System in Use
        </h1>
        <p style={{ color: "var(--color-text-secondary)", maxWidth: "52ch", fontSize: "15px", lineHeight: 1.65 }}>
          Five applications assembled purely from tokens and components. No hardcoded values.
          Proof that the system composes.
        </p>
      </section>

      {/* Web hero */}
      <section className="section-container" style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <Divider variant="line-dot-label" label="Web Hero" className="mb-8" />
        <WebHero />
      </section>

      {/* Deck title */}
      <section className="section-container" style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <Divider variant="line-dot-label" label="Pitch Deck — Title Slide" className="mb-8" />
        <DeckTitle />
      </section>

      {/* Social posts */}
      <section className="section-container" style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <Divider variant="line-dot-label" label="Social Templates" className="mb-8" />
        <div className="flex flex-wrap gap-4">
          <SocialPost type="stat" />
          <SocialPost type="quote" />
          <SocialPost type="announce" />
        </div>
      </section>

      {/* Email signature */}
      <section className="section-container" style={{ paddingTop: "60px", paddingBottom: "60px", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <Divider variant="line-dot-label" label="Email Signature" className="mb-8" />
        <EmailSignature />
      </section>

      {/* Proposal header */}
      <section className="section-container" style={{ paddingTop: "60px", paddingBottom: "80px" }}>
        <Divider variant="line-dot-label" label="One-Page Proposal Header" className="mb-8" />
        <ProposalHeader />
      </section>
    </div>
  );
}
