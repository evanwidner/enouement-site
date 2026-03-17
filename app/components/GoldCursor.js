"use client";

import { useEffect, useRef } from "react";

export default function GoldCursor() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const trail = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      trail.current.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
      if (trail.current.length > 40) trail.current.shift();
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Trail particles
      for (let i = trail.current.length - 1; i >= 0; i--) {
        const p = trail.current[i];
        p.life -= 0.025;
        p.x += p.vx;
        p.y += p.vy;
        if (p.life <= 0) {
          trail.current.splice(i, 1);
          continue;
        }
        const alpha = p.life * 0.4;
        const radius = p.life * 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 148, 90, ${alpha})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 3, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 3);
        grad.addColorStop(0, `rgba(168, 134, 78, ${alpha * 0.3})`);
        grad.addColorStop(1, "rgba(168, 134, 78, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Main cursor dot
      const mx = mouse.current.x;
      const my = mouse.current.y;
      ctx.beginPath();
      ctx.arc(mx, my, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#b8945a";
      ctx.fill();

      // Cursor glow
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 20);
      glow.addColorStop(0, "rgba(168, 134, 78, 0.25)");
      glow.addColorStop(1, "rgba(168, 134, 78, 0)");
      ctx.beginPath();
      ctx.arc(mx, my, 20, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
        cursor: "none",
      }}
    />
  );
}
