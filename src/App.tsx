import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import FoundationPage from "./pages/FoundationPage/FoundationPage";
import ColorPage from "./pages/ColorPage/ColorPage";
import TypographyPage from "./pages/TypographyPage/TypographyPage";
import ComponentsPage from "./pages/ComponentsPage/ComponentsPage";
import LogoPage from "./pages/LogoPage/LogoPage";
import VoicePage from "./pages/VoicePage/VoicePage";
import ArtDirectionPage from "./pages/ArtDirectionPage/ArtDirectionPage";
import ApplicationsPage from "./pages/ApplicationsPage/ApplicationsPage";

const NAV_ITEMS = [
  { path: "/",            label: "Foundation",    eyebrow: "01" },
  { path: "/color",       label: "Color",          eyebrow: "02" },
  { path: "/typography",  label: "Typography",     eyebrow: "03" },
  { path: "/components",  label: "Components",     eyebrow: "04" },
  { path: "/logo",        label: "Logo",           eyebrow: "05" },
  { path: "/voice",       label: "Voice & Tone",   eyebrow: "06" },
  { path: "/art",         label: "Art Direction",  eyebrow: "07" },
  { path: "/applications",label: "Applications",   eyebrow: "08" },
];

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("tcg-theme") as "dark" | "light") ?? "dark";
  });

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "light") {
      html.classList.add("light");
    } else {
      html.classList.remove("light");
    }
    localStorage.setItem("tcg-theme", theme);
  }, [theme]);

  const toggle = () => setTheme(t => t === "dark" ? "light" : "dark");
  return { theme, toggle };
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M12.95 3.05l-1.06 1.06M4.11 11.89l-1.06 1.06" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z" />
    </svg>
  );
}

interface TopNavProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

function TopNav({ theme, onToggleTheme }: TopNavProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top header — all viewports */}
      <header
        className="fixed top-0 left-0 right-0 z-nav flex items-center justify-between"
        style={{
          height: "60px",
          backgroundColor: "var(--color-bg-surface)",
          borderBottom: "1px solid var(--color-border-subtle)",
          paddingLeft: "clamp(20px, 4vw, 48px)",
          paddingRight: "clamp(20px, 4vw, 48px)",
        }}
      >
        {/* Wordmark */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "15px",
            letterSpacing: "-0.02em",
            color: "var(--color-text-primary)",
            flexShrink: 0,
          }}
        >
          the{" "}
          <span style={{ color: "var(--color-text-accent)" }}>CONCRETE</span>{" "}
          <span style={{ fontWeight: 300 }}>GROUP</span>
        </span>

        {/* Desktop nav items */}
        <nav className="hidden lg:flex items-stretch h-full" aria-label="Site navigation">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className="flex items-center transition-tcg-micro"
              style={({ isActive }) => ({
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: isActive ? 600 : 400,
                letterSpacing: "0",
                color: isActive ? "var(--color-text-accent)" : "var(--color-text-muted)",
                padding: "0 14px",
                borderBottom: isActive
                  ? "2px solid var(--color-border-accent)"
                  : "2px solid transparent",
                whiteSpace: "nowrap",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="transition-tcg-micro"
            style={{
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
              border: "1px solid var(--color-border-subtle)",
              backgroundColor: "transparent",
              color: "var(--color-text-muted)",
              cursor: "pointer",
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border-accent)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-accent)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border-subtle)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)";
            }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2"
            style={{ color: "var(--color-text-secondary)", lineHeight: 1 }}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <nav
          className="lg:hidden fixed inset-0 z-overlay overflow-y-auto"
          style={{ backgroundColor: "var(--color-bg-surface)", paddingTop: "60px" }}
          aria-label="Site navigation"
        >
          <ul className="flex flex-col gap-1 px-4 py-4">
            {NAV_ITEMS.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-4 py-3 px-4 transition-tcg-micro ${
                      isActive ? "bg-surface-raised" : ""
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive
                      ? "var(--color-text-accent)"
                      : "var(--color-text-secondary)",
                  })}
                >
                  <span
                    className="text-eyebrow"
                    style={{ color: "var(--color-text-muted)", minWidth: "20px" }}
                  >
                    {item.eyebrow}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "15px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div
            className="px-8 py-4"
            style={{ borderTop: "1px solid var(--color-border-subtle)" }}
          >
            <span
              className="text-eyebrow"
              style={{ color: "var(--color-text-muted)", fontSize: "10px" }}
            >
              v1.0 — palette confirmed
            </span>
          </div>
        </nav>
      )}
    </>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-bg-base)" }}>
      <TopNav theme={theme} onToggleTheme={toggle} />

      {/* Main content — offset for fixed top header on all viewports */}
      <main style={{ paddingTop: "60px" }}>
        <Routes>
          <Route path="/"             element={<FoundationPage />} />
          <Route path="/color"        element={<ColorPage />} />
          <Route path="/typography"   element={<TypographyPage />} />
          <Route path="/components"   element={<ComponentsPage />} />
          <Route path="/logo"         element={<LogoPage />} />
          <Route path="/voice"        element={<VoicePage />} />
          <Route path="/art"          element={<ArtDirectionPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
        </Routes>
      </main>
    </div>
  );
}
