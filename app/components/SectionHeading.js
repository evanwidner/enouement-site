export default function SectionHeading({ children, style = {} }) {
  return (
    <h2
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 30,
        fontWeight: 300,
        color: "#faf8f4",
        lineHeight: 1.2,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}
