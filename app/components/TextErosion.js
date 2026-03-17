"use client";

import { useEffect, useRef } from "react";

export default function TextErosion({ text, tag = "h2", style = {} }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const particlesRef = useRef([]);
  const erosionRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const textEl = textRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnEmbers = (count, rect) => {
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: rect.left + Math.random() * rect.width - container.getBoundingClientRect().left,
          y: rect.top + Math.random() * rect.height - container.getBoundingClientRect().top,
          vx: (Math.random() - 0.5) * 2,
          vy: -Math.random() * 2 - 0.5,
          life: 1,
          size: Math.random() * 2.5 + 0.5,
          gold: Math.random(),
        });
      }
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;
      // Erode as section scrolls out of view (top going above viewport)
      const scrollOut = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.6)));
      erosionRef.current = scrollOut;

      if (textEl) {
        textEl.style.opacity = Math.max(0, 1 - scrollOut * 1.5);
        textEl.style.filter = `blur(${scrollOut * 2}px)`;
      }

      if (scrollOut > 0.05 && scrollOut < 0.95) {
        const textRect = textEl.getBoundingClientRect();
        spawnEmbers(Math.floor(scrollOut * 3), textRect);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life -= 0.015;
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.02; // Float upward
        p.vx *= 0.99;

        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const alpha = p.life * 0.8;
        const r = 168 + p.gold * 50;
        const g = 134 + p.gold * 30;
        const b = 78 - p.gold * 20;

        // Ember core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();

        // Glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.3})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const Tag = tag;

  return (
    <div ref={containerRef} style={{ position: "relative", ...style }}>
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <Tag
        ref={textRef}
        style={{
          position: "relative",
          zIndex: 1,
          transition: "opacity 0.1s, filter 0.1s",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 48,
          fontWeight: 300,
          color: "#faf8f4",
          lineHeight: 1.1,
        }}
      >
        {text}
      </Tag>
    </div>
  );
}
