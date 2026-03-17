"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 220,
        height: "100vh",
        background: "#111009",
        backgroundImage:
          "radial-gradient(ellipse 80% 60% at 20% 100%, rgba(168,134,78,0.08) 0%, transparent 60%)",
        display: "flex",
        flexDirection: "column",
        zIndex: 100,
        borderRight: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Brand Lockup */}
      <div
        style={{
          padding: "40px 28px 32px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.35em",
            color: "#b0a890",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Énouement
        </div>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 7,
            letterSpacing: "0.28em",
            color: "#7a7264",
            textTransform: "uppercase",
            marginBottom: 3,
          }}
        >
          Advisory Partners
        </div>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 7,
            letterSpacing: "0.28em",
            color: "#7a7264",
            textTransform: "uppercase",
          }}
        >
          Est. 2026
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: "24px 0", flex: 1 }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 9,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: isActive ? "#faf8f4" : "#7a7264",
                  padding: "11px 28px",
                  borderLeft: isActive
                    ? "1px solid rgba(168,134,78,0.6)"
                    : "1px solid transparent",
                  background: isActive ? "rgba(168,134,78,0.04)" : "none",
                  cursor: "pointer",
                  transition: "color 0.3s ease, background 0.3s ease",
                }}
              >
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer seal */}
      <div
        style={{
          padding: "20px 28px 32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 28,
            fontWeight: 300,
            fontStyle: "italic",
            color: "rgba(168,134,78,0.2)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          É
        </span>
      </div>
    </aside>
  );
}
