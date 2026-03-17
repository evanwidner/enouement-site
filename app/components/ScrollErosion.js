"use client";

import { useEffect, useRef } from "react";

// Wrap any section — as it scrolls out of view, text characters
// decompose into upward-drifting gold flakes/embers
export default function ScrollErosion({ children }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);
  const erosionRef = useRef(0); // 0 = fully visible, 1 = fully eroded

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w, h;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Scroll handler — calculate how far we've exited the viewport
    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;

      // Start eroding when section top reaches top 20% of viewport
      // Fully eroded when section top is above viewport
      const exitStart = vh * 0.2;
      const exitEnd = -rect.height * 0.3;

      if (rect.top > exitStart) {
        erosionRef.current = 0;
      } else if (rect.top < exitEnd) {
        erosionRef.current = 1;
      } else {
        erosionRef.current = 1 - (rect.top - exitEnd) / (exitStart - exitEnd);
      }
    };

    // Spawn ember particles based on erosion level
    let lastErosion = 0;
    const spawnEmbers = () => {
      const erosion = erosionRef.current;
      const delta = erosion - lastErosion;

      // Only spawn when erosion is increasing (scrolling out)
      if (delta > 0.002 && erosion > 0.05) {
        const count = Math.floor(delta * 80) + 1;
        for (let i = 0; i < count; i++) {
          particlesRef.current.push({
            x: Math.random() * w,
            y: h * (1 - erosion) + Math.random() * 40 - 20,
            vx: (Math.random() - 0.5) * 1.2,
            vy: -(Math.random() * 2 + 0.5),
            size: Math.random() * 3 + 1,
            life: 1,
            decay: 0.008 + Math.random() * 0.012,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.1,
            bright: 0.5 + Math.random() * 0.5,
          });
        }
      }
      lastErosion = erosion;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      spawnEmbers();

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.vy -= 0.02; // slight upward acceleration
        p.y += p.vy;
        p.vx *= 0.99;
        p.rotation += p.rotSpeed;

        const alpha = p.life * 0.7;
        const r = 200 + p.bright * 55;
        const g = 160 + p.bright * 30;
        const b = 60 + p.bright * 30;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = alpha;

        // Gold flake — small rectangle rotated
        ctx.fillStyle = "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
        const sw = p.size * 1.5;
        const sh = p.size * 0.6;
        ctx.fillRect(-sw / 2, -sh / 2, sw, sh);

        // Bright core
        ctx.fillStyle = "rgba(255, 240, 200, " + (alpha * 0.4) + ")";
        ctx.fillRect(-sw / 4, -sh / 4, sw / 2, sh / 2);

        ctx.globalAlpha = 1;
        ctx.restore();
      }

      // Apply erosion mask — fade out content from top down
      const erosion = erosionRef.current;
      if (erosion > 0.01) {
        wrap.style.maskImage = `linear-gradient(to bottom, transparent 0%, black ${erosion * 100}%)`;
        wrap.style.WebkitMaskImage = `linear-gradient(to bottom, transparent 0%, black ${erosion * 100}%)`;
      } else {
        wrap.style.maskImage = "none";
        wrap.style.WebkitMaskImage = "none";
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      {children}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </div>
  );
}
