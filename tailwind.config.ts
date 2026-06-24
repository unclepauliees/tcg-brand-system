/**
 * Tailwind config — reads from CSS custom properties (token layer).
 * No hardcoded values here. All design decisions live in tokens/tokens.json.
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    // Reset Tailwind defaults — TCG token system is the only source of truth
    colors: {
      transparent: "transparent",
      current: "currentColor",

      // Semantic aliases — components use these
      "bg-base":           "var(--color-bg-base)",
      "bg-surface":        "var(--color-bg-surface)",
      "bg-surface-raised": "var(--color-bg-surface-raised)",
      "bg-invert":         "var(--color-bg-invert)",
      "bg-invert-muted":   "var(--color-bg-invert-muted)",
      "bg-accent":         "var(--color-bg-accent)",
      "bg-sage":           "var(--color-bg-sage)",

      "text-primary":      "var(--color-text-primary)",
      "text-secondary":    "var(--color-text-secondary)",
      "text-muted":        "var(--color-text-muted)",
      "text-accent":       "var(--color-text-accent)",
      "text-on-invert":    "var(--color-text-on-invert)",
      "text-on-accent":    "var(--color-text-on-accent)",

      "border-subtle":     "var(--color-border-subtle)",
      "border-default":    "var(--color-border-default)",
      "border-strong":     "var(--color-border-strong)",
      "border-accent":     "var(--color-border-accent)",
      "border-sage":       "var(--color-border-sage)",

      "state-error":       "var(--color-state-error)",
      "state-success":     "var(--color-state-success)",
      "state-warning":     "var(--color-state-warning)",

      // Raw primitives exposed for contrast matrix only
      "concrete-black":    "#1C1C1A",
      "brass":             "#C8A35C",
      "sage":              "#6E7656",
      "off-white":         "#ECEAE3",
      "mid-grey":          "#4A4D45",
      "true-black":        "#0F0F0D",
      "true-white":        "#FFFFFF",
      "neutral-300":       "#BAB6AB",
      "neutral-400":       "#908D83",
      "neutral-500":       "#6B6860",
      "neutral-600":       "#4A4D45",
      "neutral-700":       "#333330",
      "neutral-800":       "#242421",
    },

    fontFamily: {
      display: "var(--font-display)",
      eyebrow: "var(--font-eyebrow)",
      body:    "var(--font-body)",
      sans:    "var(--font-body)",
      mono:    "var(--font-eyebrow)",
    },

    fontSize: {
      xs:   ["11px",  { lineHeight: "1" }],
      sm:   ["13px",  { lineHeight: "1.1" }],
      base: ["16px",  { lineHeight: "1.6" }],
      md:   ["18px",  { lineHeight: "1.6" }],
      lg:   ["21px",  { lineHeight: "1.25" }],
      xl:   ["24px",  { lineHeight: "1.2" }],
      "2xl":["32px",  { lineHeight: "1.1" }],
      "3xl":["40px",  { lineHeight: "1.1" }],
      "4xl":["56px",  { lineHeight: "1" }],
      "5xl":["72px",  { lineHeight: "1" }],
      "6xl":["96px",  { lineHeight: "1" }],
      "7xl":["128px", { lineHeight: "1" }],
    },

    letterSpacing: {
      tighter: "-0.03em",
      tight:   "-0.01em",
      normal:  "0em",
      wide:    "0.06em",
      wider:   "0.12em",
      widest:  "0.2em",
    },

    fontWeight: {
      light:    "300",
      normal:   "400",
      medium:   "500",
      semibold: "600",
      bold:     "700",
      black:    "900",
    },

    lineHeight: {
      none:    "1",
      tight:   "1.1",
      snug:    "1.2",
      heading: "1.25",
      body:    "1.6",
      loose:   "1.75",
    },

    spacing: {
      "0":  "0px",
      "1":  "4px",
      "2":  "8px",
      "3":  "12px",
      "4":  "16px",
      "5":  "20px",
      "6":  "24px",
      "7":  "28px",
      "8":  "32px",
      "9":  "36px",
      "10": "40px",
      "11": "44px",
      "12": "48px",
      "14": "56px",
      "16": "64px",
      "20": "80px",
      "24": "96px",
      "28": "112px",
      "32": "128px",
      "40": "160px",
      "44": "176px",
      "48": "192px",
      "52": "208px",
      "56": "224px",
      "60": "240px",
      "64": "256px",
      "72": "288px",
      "80": "320px",
    },

    borderRadius: {
      none: "0px",
      sm:   "2px",
      DEFAULT: "4px",
      pill: "999px",
    },

    borderWidth: {
      DEFAULT: "1px",
      "0":     "0px",
      thick:   "2px",
    },

    transitionDuration: {
      fast:    "150ms",
      DEFAULT: "250ms",
      slow:    "400ms",
      crawl:   "600ms",
    },

    transitionTimingFunction: {
      DEFAULT:    "cubic-bezier(0.4, 0, 0.2, 1)",
      decelerate: "cubic-bezier(0, 0, 0.2, 1)",
      accelerate: "cubic-bezier(0.4, 0, 1, 1)",
      linear:     "linear",
    },

    zIndex: {
      auto:    "auto",
      "0":     "0",
      raised:  "10",
      overlay: "20",
      modal:   "40",
      nav:     "100",
      toast:   "1000",
    },

    extend: {
      maxWidth: {
        prose:    "65ch",
        site:     "1440px",
        content:  "1200px",
        narrow:   "720px",
      },
      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
