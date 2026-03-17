"use client";

import { useRef, useEffect } from "react";

export default function BreathingFog({ height = 350 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w, h;
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    let raf;

    const draw = () => {
      time += 0.003; // very slow drift
      ctx.clearRect(0, 0, w, h);

      // 3 overlapping radial gradients whose centers drift independently
      const layers = [
        {
          // Primary — large, warm gold
          cx: 0.5 + Math.sin(time * 0.7) * 0.2,
          cy: 0.5 + Math.cos(time * 0.5) * 0.15,
          rx: 0.6,
          ry: 0.5,
          r: 168, g: 134, b: 78,
          alpha: 0.07,
        },
        {
          // Secondary — offset, slightly cooler
          cx: 0.4 + Math.cos(time * 0.9 + 1.2) * 0.25,
          cy: 0.6 + Math.sin(time * 0.6 + 0.8) * 0.2,
          rx: 0.45,
          ry: 0.4,
          r: 184, g: 160, b: 110,
          alpha: 0.05,
        },
        {
          // Tertiary — small accent
          cx: 0.6 + Math.sin(time * 1.1 + 2.5) * 0.15,
          cy: 0.4 + Math.cos(time * 0.8 + 1.5) * 0.18,
          rx: 0.3,
          ry: 0.25,
          r: 200, g: 170, b: 100,
          alpha: 0.04,
        },
      ];

      for (const layer of layers) {
        const cx = layer.cx * w;
        const cy = layer.cy * h;
        const radius = Math.max(layer.rx * w, layer.ry * h);

        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grd.addColorStop(0, `rgba(${layer.r},${layer.g},${layer.b},${layer.alpha})`);
        grd.addColorStop(0.5, `rgba(${layer.r},${layer.g},${layer.b},${layer.alpha * 0.4})`);
        grd.addColorStop(1, "transparent");

        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle "breathing" pulse on overall opacity
      const breath = 1 + Math.sin(time * 2.5) * 0.12;
      ctx.globalAlpha = breath;
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: height,
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}
