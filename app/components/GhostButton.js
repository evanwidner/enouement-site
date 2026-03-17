"use client";

export default function GhostButton({ children, onClick, href, style = {} }) {
  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={href}
      onClick={onClick}
      style={{
        display: "inline-block",
        background: "none",
        border: "1px solid rgba(255,255,255,0.12)",
        color: "#b0a890",
        padding: "13px 28px",
        fontFamily: "'DM Mono', monospace",
        fontSize: 10,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        cursor: "pointer",
        textDecoration: "none",
        borderRadius: 0,
        transition: "border-color 0.3s ease, color 0.3s ease",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
