"use client";

import { useEffect, useRef } from "react";

// Perlin noise for flow field
function createNoise() {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const g = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
  function fade(t) { return t*t*t*(t*(t*6-15)+10); }
  function lerp(a,b,t) { return a+t*(b-a); }
  return function(x,y) {
    const X=Math.floor(x)&255, Y=Math.floor(y)&255;
    x-=Math.floor(x); y-=Math.floor(y);
    const u=fade(x), v=fade(y);
    const a=perm[X]+Y, b=perm[X+1]+Y;
    const g00=g[perm[a]%8], g10=g[perm[b]%8], g01=g[perm[a+1]%8], g11=g[perm[b+1]%8];
    return lerp(
      lerp(g00[0]*x+g00[1]*y, g10[0]*(x-1)+g10[1]*y, u),
      lerp(g01[0]*x+g01[1]*(y-1), g11[0]*(x-1)+g11[1]*(y-1), u), v
    );
  };
}

export default function FlowField({ height = 300, opacity = 0.5 }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const noise = createNoise();

    let w, h;
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pre-compute long flowing streamlines
    const SCALE = 0.0025;
    const LINES = 60;
    const STEPS = 200;
    const STEP_SIZE = 2.5;

    // Build static streamline paths
    const streamlines = [];
    for (let i = 0; i < LINES; i++) {
      const points = [];
      let x = Math.random() * w;
      let y = Math.random() * h;
      for (let s = 0; s < STEPS; s++) {
        points.push({ x, y });
        const angle = noise(x * SCALE, y * SCALE) * Math.PI * 3;
        x += Math.cos(angle) * STEP_SIZE;
        y += Math.sin(angle) * STEP_SIZE;
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20) break;
      }
      if (points.length > 10) {
        streamlines.push({
          points,
          width: 0.3 + Math.random() * 0.8,
          bright: 0.3 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.7,
        });
      }
    }

    let time = 0;

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, w, h);

      for (let l = 0; l < streamlines.length; l++) {
        const line = streamlines[l];
        const pts = line.points;
        const len = pts.length;

        // Animated "window" that slides along the streamline
        const windowSize = len * 0.4;
        const pos = ((time * line.speed + line.phase) % 1) * (len + windowSize) - windowSize * 0.5;

        ctx.beginPath();
        let started = false;

        for (let i = 0; i < len; i++) {
          // Calculate alpha based on distance from window center
          const distFromCenter = Math.abs(i - pos);
          if (distFromCenter > windowSize) continue;

          const localAlpha = 1 - distFromCenter / windowSize;
          const taperStart = Math.min(1, i / 8);
          const taperEnd = Math.min(1, (len - i) / 8);
          const alpha = localAlpha * localAlpha * taperStart * taperEnd * 0.25 * line.bright;

          if (alpha < 0.005) continue;

          const r = 168 + line.bright * 45;
          const g = 134 + line.bright * 30;
          const b = 78 + line.bright * 15;

          if (!started) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            started = true;
          } else {
            ctx.lineTo(pts[i].x, pts[i].y);
          }

          // Draw segment with fade
          if (started && i > 0) {
            ctx.strokeStyle = "rgba(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + "," + alpha + ")";
            ctx.lineWidth = line.width;
            ctx.lineCap = "round";
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: height,
        display: "block",
        opacity: opacity,
      }}
    />
  );
}
