"use client";

import { useEffect, useRef, useState } from "react";

// A horizontal rule that subtly bends and reshapes as you scroll,
// tied 1:1 to scroll position. SVG path morphing.
export default function MorphingRule({ style = {} }) {
  const svgRef = useRef(null);
  const [pathD, setPathD] = useState("");

  useEffect(() => {
    const update = () => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      // Scroll progress relative to this element's position
      // 0 = element at bottom of viewport, 1 = element at top
      const progress = 1 - (rect.top / vh);
      const t = Math.max(0, Math.min(1, progress));

      const w = rect.width || 300;
      // Generate a subtly curved path based on scroll position
      const amplitude = Math.sin(t * Math.PI) * 6; // max 6px bend
      const frequency = 1 + t * 0.5;

      // Build the SVG path — a line with subtle wave
      const points = [];
      const segments = 40;
      for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * w;
        const norm = i / segments;
        // Wave that shifts with scroll
        const y = 12 + Math.sin(norm * Math.PI * frequency * 2 + t * Math.PI * 2) * amplitude
          * Math.sin(norm * Math.PI); // taper at edges
        points.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
      }
      setPathD(points.join(" "));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div style={{ margin: "0 52px", ...style }}>
      <svg
        ref={svgRef}
        width="100%"
        height="24"
        style={{ display: "block", overflow: "visible" }}
        preserveAspectRatio="none"
      >
        <path
          d={pathD}
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
          style={{ transition: "d 0.05s linear" }}
        />
        {/* Subtle gold shimmer on the curve */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(168,134,78,0.06)"
          strokeWidth="0.5"
          style={{ transition: "d 0.05s linear" }}
        />
      </svg>
    </div>
  );
}
