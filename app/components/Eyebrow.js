export default function Eyebrow({ children, style = {} }) {
  return (
    <div
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: 9,
        letterSpacing: "0.35em",
        textTransform: "uppercase",
        color: "#b0a890",
        marginBottom: 12,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
