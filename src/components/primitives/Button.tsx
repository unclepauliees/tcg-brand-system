import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "text";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const styles: Record<ButtonVariant, { base: string; style: React.CSSProperties }> = {
  primary: {
    base: "inline-flex items-center justify-center font-medium tracking-wide transition-tcg-micro cursor-pointer",
    style: {
      backgroundColor: "var(--color-bg-accent)",
      color: "var(--color-text-on-accent)",
      border: "2px solid var(--color-border-accent)",
      fontFamily: "var(--font-eyebrow)",
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
      borderRadius: "0px",
    },
  },
  secondary: {
    base: "inline-flex items-center justify-center font-medium tracking-wide transition-tcg-micro cursor-pointer",
    style: {
      backgroundColor: "transparent",
      color: "var(--color-text-primary)",
      border: "1.5px solid var(--color-border-strong)",
      fontFamily: "var(--font-eyebrow)",
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
      borderRadius: "0px",
    },
  },
  ghost: {
    base: "inline-flex items-center justify-center font-medium tracking-wide transition-tcg-micro cursor-pointer",
    style: {
      backgroundColor: "transparent",
      color: "var(--color-text-secondary)",
      border: "1px solid transparent",
      fontFamily: "var(--font-eyebrow)",
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
      borderRadius: "0px",
    },
  },
  text: {
    base: "inline-flex items-center gap-2 transition-tcg-micro cursor-pointer",
    style: {
      backgroundColor: "transparent",
      color: "var(--color-text-accent)",
      border: "none",
      fontFamily: "var(--font-body)",
      fontSize: "14px",
      fontWeight: 500,
      padding: "0",
      borderRadius: "0px",
    },
  },
};

const sizes: Record<ButtonSize, { className: string; style: React.CSSProperties }> = {
  sm: { className: "", style: { fontSize: "10px", padding: "10px 20px", minHeight: "36px" } },
  md: { className: "", style: { fontSize: "11px", padding: "13px 28px", minHeight: "44px" } },
  lg: { className: "", style: { fontSize: "12px", padding: "16px 36px", minHeight: "52px" } },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading = false, children, disabled, style, ...props }, ref) => {
    const v = styles[variant];
    const s = sizes[size];
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        {...props}
        className={`${v.base} ${props.className ?? ""}`}
        style={{
          ...v.style,
          ...(variant !== "text" ? s.style : {}),
          opacity: isDisabled ? 0.4 : 1,
          cursor: isDisabled ? "not-allowed" : "pointer",
          ...style,
        }}
        onMouseEnter={e => {
          if (isDisabled) return;
          const el = e.currentTarget;
          if (variant === "primary") {
            el.style.backgroundColor = "var(--color-text-accent)";
            el.style.filter = "brightness(1.08)";
          } else if (variant === "secondary") {
            el.style.backgroundColor = "var(--color-bg-surface-raised)";
          } else if (variant === "ghost") {
            el.style.color = "var(--color-text-primary)";
          }
          props.onMouseEnter?.(e);
        }}
        onMouseLeave={e => {
          if (isDisabled) return;
          const el = e.currentTarget;
          el.style.backgroundColor = v.style.backgroundColor ?? "";
          el.style.color = v.style.color ?? "";
          el.style.filter = "";
          props.onMouseLeave?.(e);
        }}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin"
              width="14" height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="5" strokeOpacity="0.3" />
              <path d="M7 2a5 5 0 0 1 5 5" />
            </svg>
            <span>Loading</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
