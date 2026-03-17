"use client";

export default function GoldButton({ children, onClick, href, style = {} }) {
  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={href}
      onClick={onClick}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-block",
        background: "#0a0a0a",
        color: "#faf8f4",
        border: "none",
        padding: "14px 28px",
        fontFamily: "'DM Mono', monospace",
        fontSize: 10,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        cursor: "pointer",
        textDecoration: "none",
        boxShadow:
          "0 0 0 1px rgba(168,134,78,0.15), inset 0 1px 0 rgba(168,134,78,0.08)",
        borderRadius: 0,
        ...style,
      }}
    >
      {/* Left glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 100% at 0% 50%, rgba(180,140,60,0.13) 0%, transparent 60%)",
        }}
      />
      {/* Right glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 100% at 100% 50%, rgba(180,140,60,0.13) 0%, transparent 60%)",
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </Tag>
  );
}
