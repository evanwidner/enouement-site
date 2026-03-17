"use client";

import { useRef, useState, useEffect } from "react";

export default function GoldShimmerHeading({ children, style = {}, as: Tag = "h2" }) {
  const ref = useRef(null);
  const [shimmerX, setShimmerX] = useState(-100);

  // Track cursor globally — shimmer follows mouse across the page,
  // mapped relative to this heading's position on screen
  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      setShimmerX(x);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Only show shimmer when cursor is reasonably near (within viewport-width range)
  const active = shimmerX > -60 && shimmerX < 160;

  const baseStyle = {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(26px, 3.5vw, 34px)",
    fontWeight: 300,
    color: "#faf8f4",
    position: "relative",
    display: "inline-block",
    cursor: "default",
    backgroundImage: active
      ? `linear-gradient(
          105deg,
          #faf8f4 0%,
          #faf8f4 ${shimmerX - 18}%,
          rgba(212, 185, 120, 0.85) ${shimmerX - 8}%,
          rgba(255, 240, 200, 0.95) ${shimmerX - 2}%,
          rgba(255, 250, 230, 1) ${shimmerX}%,
          rgba(255, 240, 200, 0.95) ${shimmerX + 2}%,
          rgba(212, 185, 120, 0.85) ${shimmerX + 8}%,
          #faf8f4 ${shimmerX + 18}%,
          #faf8f4 100%
        )`
      : "none",
    WebkitBackgroundClip: active ? "text" : "unset",
    backgroundClip: active ? "text" : "unset",
    WebkitTextFillColor: active ? "transparent" : "#faf8f4",
    transition: "all 0.1s ease",
    ...style,
  };

  return (
    <Tag ref={ref} style={baseStyle}>
      {children}
    </Tag>
  );
}
