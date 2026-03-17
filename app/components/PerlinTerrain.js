"use client";

import { useEffect, useRef } from "react";

// Perlin noise implementation
function createNoise() {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  const grad3 = [
    [1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],
    [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],
    [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1],
  ];

  function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function lerp(a, b, t) { return a + t * (b - a); }
  function dot(g, x, y) { return g[0] * x + g[1] * y; }

  return function noise2d(x, y) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    const u = fade(x);
    const v = fade(y);
    const a = perm[X] + Y;
    const b = perm[X + 1] + Y;
    return lerp(
      lerp(dot(grad3[perm[a] % 12], x, y), dot(grad3[perm[b] % 12], x - 1, y), u),
      lerp(dot(grad3[perm[a + 1] % 12], x, y - 1), dot(grad3[perm[b + 1] % 12], x - 1, y - 1), u),
      v
    );
  };
}

export default function PerlinTerrain({ height = 400 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const noise = createNoise();
    let raf;
    let time = 0;

    const COLS = 100;
    const ROWS = 50;

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = height;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.003;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cellW = w / COLS;
      const cellH = h / ROWS;

      // Draw wireframe
      ctx.strokeStyle = "rgba(138, 110, 58, 0.35)";
      ctx.lineWidth = 0.8;

      const getHeight = (col, row) => {
        const nx = col / COLS * 3 + time;
        const ny = row / ROWS * 3;
        const n = noise(nx, ny) * 0.5 + noise(nx * 2, ny * 2) * 0.25;
        return n * 80;
      };

      // Horizontal lines
      for (let row = 0; row < ROWS; row++) {
        ctx.beginPath();
        for (let col = 0; col <= COLS; col++) {
          const x = col * cellW;
          const baseY = row * cellH + h * 0.15;
          const elev = getHeight(col, row);
          const y = baseY - elev;

          // Perspective foreshortening
          const perspective = 0.3 + (row / ROWS) * 0.7;
          const py = h * 0.5 + (y - h * 0.5) * perspective;
          const px = w * 0.5 + (x - w * 0.5) * perspective;

          if (col === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const alpha = 0.15 + (row / ROWS) * 0.30;
        ctx.strokeStyle = `rgba(168, 134, 78, ${alpha})`;
        ctx.stroke();
      }

      // Vertical lines (sparser)
      for (let col = 0; col <= COLS; col += 2) {
        ctx.beginPath();
        for (let row = 0; row < ROWS; row++) {
          const x = col * cellW;
          const baseY = row * cellH + h * 0.15;
          const elev = getHeight(col, row);
          const y = baseY - elev;

          const perspective = 0.3 + (row / ROWS) * 0.7;
          const py = h * 0.5 + (y - h * 0.5) * perspective;
          const px = w * 0.5 + (x - w * 0.5) * perspective;

          if (row === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const alpha = 0.08 + (col / COLS) * 0.18;
        ctx.strokeStyle = `rgba(168, 134, 78, ${alpha})`;
        ctx.stroke();
      }

      // Glow dots at peaks
      for (let row = 0; row < ROWS; row += 3) {
        for (let col = 0; col < COLS; col += 4) {
          const x = col * cellW;
          const baseY = row * cellH + h * 0.15;
          const elev = getHeight(col, row);
          if (elev > 30) {
            const y = baseY - elev;
            const perspective = 0.3 + (row / ROWS) * 0.7;
            const py = h * 0.5 + (y - h * 0.5) * perspective;
            const px = w * 0.5 + (x - w * 0.5) * perspective;
            const intensity = Math.min(1, (elev - 30) / 40);

            const grad = ctx.createRadialGradient(px, py, 0, px, py, 6);
            grad.addColorStop(0, `rgba(200, 165, 100, ${intensity * 0.7})`);
            grad.addColorStop(1, "rgba(200, 165, 100, 0)");
            ctx.beginPath();
            ctx.arc(px, py, 6, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: "block",
        width: "100%",
        height,
        pointerEvents: "none",
      }}
    />
  );
}
