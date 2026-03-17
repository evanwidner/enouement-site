"use client";

import { useEffect, useRef } from "react";

export default function VoronoiTransition({ children, direction = "cream-to-dark" }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const NUM_POINTS = 60;
    let points = [];
    let progress = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      generatePoints();
    };

    const generatePoints = () => {
      points = [];
      for (let i = 0; i < NUM_POINTS; i++) {
        points.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          crackDelay: Math.random() * 0.5,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const cream = [245, 241, 232];
    const dark = [26, 23, 18];
    const gold = [184, 148, 90];

    const drawVoronoi = (prog) => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;
      const imageData = ctx.createImageData(w, h);
      const data = imageData.data;

      // For performance, sample every 2px
      const step = 2;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          let minDist = Infinity;
          let secondDist = Infinity;
          let closestIdx = 0;

          for (let i = 0; i < points.length; i++) {
            const dx = x - points[i].x;
            const dy = y - points[i].y;
            const d = dx * dx + dy * dy;
            if (d < minDist) {
              secondDist = minDist;
              minDist = d;
              closestIdx = i;
            } else if (d < secondDist) {
              secondDist = d;
            }
          }

          const edgeDist = Math.sqrt(secondDist) - Math.sqrt(minDist);
          const cellProg = Math.max(0, Math.min(1, (prog - points[closestIdx].crackDelay) * 2.5));
          const isCrack = edgeDist < 2.5 + prog * 4;

          let r, g, b, a = 255;
          if (isCrack && prog > 0.05) {
            const crackIntensity = Math.max(0, 1 - edgeDist / (2.5 + prog * 4));
            const glowStr = crackIntensity * Math.min(prog * 3, 1);
            r = gold[0] * glowStr + dark[0] * (1 - glowStr);
            g = gold[1] * glowStr + dark[1] * (1 - glowStr);
            b = gold[2] * glowStr + dark[2] * (1 - glowStr);
          } else {
            const from = direction === "cream-to-dark" ? cream : dark;
            const to = direction === "cream-to-dark" ? dark : cream;
            r = from[0] + (to[0] - from[0]) * cellProg;
            g = from[1] + (to[1] - from[1]) * cellProg;
            b = from[2] + (to[2] - from[2]) * cellProg;
          }

          // Fill step x step block
          for (let dy = 0; dy < step && y + dy < h; dy++) {
            for (let dx = 0; dx < step && x + dx < w; dx++) {
              const idx = ((y + dy) * w + (x + dx)) * 4;
              data[idx] = r;
              data[idx + 1] = g;
              data[idx + 2] = b;
              data[idx + 3] = a;
            }
          }
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;
      const triggerStart = viewH * 0.7;
      const triggerEnd = -rect.height * 0.3;
      progress = Math.max(0, Math.min(1, (triggerStart - rect.top) / (triggerStart - triggerEnd)));
      drawVoronoi(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [direction]);

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
