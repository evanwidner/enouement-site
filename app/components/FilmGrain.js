"use client";

import { useRef, useEffect } from "react";

export default function FilmGrain({ height = 400 }) {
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

    // Create an offscreen image data at reduced resolution for performance
    const SCALE = 2; // render at 1/2 res
    let grainW = Math.ceil(w / SCALE);
    let grainH = Math.ceil(h / SCALE);

    let frame = 0;
    let raf;

    // Simple hash function for deterministic-looking noise that evolves
    const hash = (x, y, t) => {
      let n = x * 374761393 + y * 668265263 + t * 1274126177;
      n = (n ^ (n >> 13)) * 1103515245;
      return ((n ^ (n >> 16)) & 0xff) / 255;
    };

    const draw = () => {
      frame++;
      // Only update every 3 frames for slow evolution
      if (frame % 3 !== 0) {
        raf = requestAnimationFrame(draw);
        return;
      }

      // Recompute grain dimensions on resize
      grainW = Math.ceil(w / SCALE);
      grainH = Math.ceil(h / SCALE);

      const imageData = ctx.createImageData(grainW, grainH);
      const data = imageData.data;
      const t = Math.floor(frame / 3);

      for (let y = 0; y < grainH; y++) {
        for (let x = 0; x < grainW; x++) {
          const idx = (y * grainW + x) * 4;

          // Two layers of noise at different temporal speeds
          const n1 = hash(x, y, t);
          const n2 = hash(x + 1000, y + 1000, Math.floor(t / 4));

          // Blend: mostly subtle, with occasional brighter flecks
          const val = n1 * 0.7 + n2 * 0.3;

          // Gold-tinted grain: slightly warm
          const r = Math.floor(val * 28 + 6);  // 6-34
          const g = Math.floor(val * 22 + 4);  // 4-26
          const b = Math.floor(val * 14 + 2);  // 2-16

          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = Math.floor(val * 40 + 8); // alpha 8-48, very subtle
        }
      }

      // Draw at reduced size then scale up with nearest-neighbor for grain look
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;

      // Put the small image data onto a temporary canvas
      const offscreen = new OffscreenCanvas(grainW, grainH);
      const offCtx = offscreen.getContext("2d");
      offCtx.putImageData(imageData, 0, 0);

      // Draw scaled up
      ctx.drawImage(offscreen, 0, 0, w, h);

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
