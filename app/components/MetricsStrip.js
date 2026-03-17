"use client";

import { useEffect, useRef, useState } from "react";

const metrics = [
  { label: "Transactions Advised", value: 127, suffix: "+", prefix: "" },
  { label: "Capital Deployed", value: 2.4, suffix: "B", prefix: "$", decimals: 1 },
  { label: "Active Mandates", value: 14, suffix: "", prefix: "" },
  { label: "Client Retention", value: 96, suffix: "%", prefix: "" },
];

function AnimatedNumber({ value, prefix, suffix, decimals = 0, started }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * value);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.floor(display);

  return (
    <span>
      {prefix}{formatted}{suffix}
    </span>
  );
}

export default function MetricsStrip() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        justifyContent: "space-between",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 0",
        flexWrap: "wrap",
        gap: 24,
      }}
    >
      {metrics.map((m, i) => (
        <div
          key={m.label}
          style={{
            textAlign: "center",
            flex: "1 1 120px",
            animation: `enouementRise 0.8s ease ${0.2 + i * 0.15}s both`,
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 36,
              fontWeight: 300,
              color: "#faf8f4",
              lineHeight: 1,
              marginBottom: 8,
            }}
          >
            <AnimatedNumber
              value={m.value}
              prefix={m.prefix}
              suffix={m.suffix}
              decimals={m.decimals || 0}
              started={started}
            />
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 8,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#7a7264",
            }}
          >
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}
