"use client";

import { useEffect, useRef, useState } from "react";

// Perlin-ish 2D noise for gold leaf veining
function createNoise2D() {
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

export default function ParticleHero() {
  const canvasRef = useRef(null);
  const glassCanvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, active: false });
  const rafRef = useRef(null);
  const glassRafRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Ambient particle field - 2500 gold particles drifting in the void
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w, h;
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const COUNT = 1600;
    const particles = [];
    for (let i = 0; i < COUNT; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      particles.push({
        x, y,
        homeX: x, homeY: y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.4 + 0.3,
        baseSize: Math.random() * 1.4 + 0.3,
        brightness: Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    const draw = () => {
      time++;
      ctx.clearRect(0, 0, w, h);
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Gentle Brownian drift — tamer movement
        p.vx += (Math.random() - 0.5) * 0.04;
        p.vy += (Math.random() - 0.5) * 0.04;
        // Stronger homing to keep particles in place
        p.vx += (p.homeX - p.x) * 0.003;
        p.vy += (p.homeY - p.y) * 0.003;

        if (mouse.active) {
          const mx = mouse.x * w, my = mouse.y * h;
          const dx = p.x - mx, dy = p.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          // Broader, stronger cursor influence
          if (dist < 150 && dist > 1) {
            const force = (1 - dist / 150) * 0.4;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.94; p.vy *= 0.94;
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const sf = Math.min(1, spd / 3);
        const breathe = Math.sin(time * 0.015 + p.phase) * 0.2;
        p.size = p.baseSize * (1 + breathe + sf * 1.2);
        const bright = p.brightness + breathe * 0.15 + sf * 0.4;
        const r = 168 + bright * 55;
        const gg = 134 + bright * 35;
        const b = 78 + bright * 20;
        const alpha = 0.12 + bright * 0.35;

        if (p.size > 0.8) {
          const gr = p.size * 3.5;
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, gr);
          grd.addColorStop(0, "rgba(" + Math.round(r) + "," + Math.round(gg) + "," + Math.round(b) + "," + (alpha * 0.2) + ")");
          grd.addColorStop(1, "rgba(" + Math.round(r) + "," + Math.round(gg) + "," + Math.round(b) + ",0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, gr, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + Math.round(r) + "," + Math.round(gg) + "," + Math.round(b) + "," + alpha + ")";
        ctx.fill();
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
  }, []);

  // Glass text canvas with veining, caustics, and reflection band
  useEffect(() => {
    const canvas = glassCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const noise = createNoise2D();

    let w, h;
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pre-render veining texture
    const veinCanvas = document.createElement("canvas");
    const veinCtx = veinCanvas.getContext("2d");
    const VW = 1200, VH = 400;
    veinCanvas.width = VW; veinCanvas.height = VH;

    const drawVein = (sx, sy, angle, len, width, depth) => {
      if (depth <= 0 || len < 2 || width < 0.12) return;
      let x = sx, y = sy;
      const steps = Math.floor(len / 1.5);
      veinCtx.beginPath();
      veinCtx.moveTo(x, y);
      for (let i = 0; i < steps; i++) {
        const n = noise(x * 0.012, y * 0.012 + depth * 0.5) * 0.55;
        angle += n * 0.15;
        x += Math.cos(angle) * 1.5;
        y += Math.sin(angle) * 1.5;
        veinCtx.lineTo(x, y);
        if (Math.random() < 0.045 && depth > 1) {
          drawVein(x, y, angle + (Math.random() - 0.5) * 1.3, len * 0.38, width * 0.5, depth - 1);
        }
      }
      const alpha = 0.12 + (depth / 6) * 0.45;
      veinCtx.strokeStyle = "rgba(195, 160, 85, " + alpha + ")";
      veinCtx.lineWidth = width;
      veinCtx.stroke();
    };

    for (let i = 0; i < 16; i++) {
      drawVein(
        Math.random() * VW, Math.random() * VH,
        Math.random() * Math.PI * 2,
        60 + Math.random() * 140,
        1.0 + Math.random() * 1.8, 5
      );
    }

    // Micro-cracks
    veinCtx.lineWidth = 0.3;
    for (let i = 0; i < 100; i++) {
      let cx = Math.random() * VW, cy = Math.random() * VH;
      const a0 = Math.random() * Math.PI * 2;
      veinCtx.beginPath();
      veinCtx.moveTo(cx, cy);
      const segs = 3 + Math.floor(Math.random() * 8);
      for (let j = 0; j < segs; j++) {
        const a = a0 + (Math.random() - 0.5) * 1.5;
        cx += Math.cos(a) * (2 + Math.random() * 6);
        cy += Math.sin(a) * (2 + Math.random() * 4);
        veinCtx.lineTo(cx, cy);
      }
      veinCtx.strokeStyle = "rgba(170, 140, 75, " + (0.06 + Math.random() * 0.10) + ")";
      veinCtx.stroke();
    }

    let time = 0;

    const getTextProps = () => {
      const fontSize = Math.min(w * 0.13, 120);
      ctx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const tx = w / 2;
      const ty = h * 0.42;
      const m = ctx.measureText("Énouement");
      const tw = m.width;
      const th = fontSize * 1.15;
      return { fontSize, tx, ty, tw, th };
    };

    const draw = () => {
      time += 0.01;
      ctx.clearRect(0, 0, w, h);
      const mouse = mouseRef.current;
      const mx = mouse.active ? mouse.x : 0.5;
      const my = mouse.active ? mouse.y : 0.5;

      const { fontSize, tx, ty, tw, th } = getTextProps();

      // 1. Gold glow behind text
      const glowGrad = ctx.createRadialGradient(tx, ty, 0, tx, ty, tw * 0.8);
      glowGrad.addColorStop(0, "rgba(168, 134, 78, 0.10)");
      glowGrad.addColorStop(0.4, "rgba(168, 134, 78, 0.04)");
      glowGrad.addColorStop(1, "rgba(168, 134, 78, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Dark smoky glass text base
      ctx.save();
      ctx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Outer gold glow
      ctx.shadowColor = "rgba(168, 134, 78, 0.12)";
      ctx.shadowBlur = 50;
      ctx.fillStyle = "rgba(250, 248, 244, 0.0)";
      ctx.fillText("Énouement", tx, ty);
      ctx.shadowBlur = 0;
      ctx.shadowColor = "transparent";

      // Base glass fill - dark, semi-transparent
      ctx.fillStyle = "rgba(30, 28, 22, 0.7)";
      ctx.fillText("Énouement", tx, ty);

      // Edge highlight
      ctx.strokeStyle = "rgba(180, 160, 120, 0.08)";
      ctx.lineWidth = 0.5;
      ctx.strokeText("Énouement", tx, ty);
      ctx.restore();

      // 3. Gold leaf veining clipped to text
      ctx.save();
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tCtx = tempCanvas.getContext("2d");
      tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const veinX = tx - tw * 0.6;
      const veinY = ty - th * 0.6;
      const veinW = tw * 1.2;
      const veinH = th * 1.2;
      tCtx.drawImage(veinCanvas, veinX, veinY, veinW, veinH);

      tCtx.globalCompositeOperation = "destination-in";
      tCtx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      tCtx.textAlign = "center";
      tCtx.textBaseline = "middle";
      tCtx.fillStyle = "white";
      tCtx.fillText("Énouement", tx, ty);

      ctx.globalAlpha = 0.55;
      ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.restore();

      // 4. Caustic reflections following cursor
      ctx.save();
      const clipCanvas = document.createElement("canvas");
      clipCanvas.width = canvas.width;
      clipCanvas.height = canvas.height;
      const cCtx = clipCanvas.getContext("2d");
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Caustic 1 - primary, tracks cursor closely across the text
      const c1x = tx + (mx - 0.5) * tw * 1.4;
      const c1y = ty + (my - 0.5) * th * 2.0;
      const c1grad = cCtx.createRadialGradient(c1x, c1y, 0, c1x, c1y, tw * 0.3);
      c1grad.addColorStop(0, "rgba(255, 245, 210, 0.18)");
      c1grad.addColorStop(0.4, "rgba(255, 240, 200, 0.07)");
      c1grad.addColorStop(1, "rgba(255, 240, 200, 0)");
      cCtx.fillStyle = c1grad;
      cCtx.fillRect(0, 0, w, h);

      // Caustic 2 - offset, lagging behind cursor
      const wobble2 = Math.sin(time * 2.1) * 0.02;
      const c2x = tx + (mx - 0.5) * tw * -0.9 + wobble2 * tw;
      const c2y = ty + (my - 0.5) * th * -1.4;
      const c2grad = cCtx.createRadialGradient(c2x, c2y, 0, c2x, c2y, tw * 0.22);
      c2grad.addColorStop(0, "rgba(210, 185, 120, 0.12)");
      c2grad.addColorStop(0.5, "rgba(210, 185, 120, 0.04)");
      c2grad.addColorStop(1, "rgba(210, 185, 120, 0)");
      cCtx.fillStyle = c2grad;
      cCtx.fillRect(0, 0, w, h);

      // Caustic 3 - small shimmer that sweeps with cursor
      const wobble3 = Math.cos(time * 3.3) * 0.03;
      const c3x = tx + (mx - 0.5) * tw * 0.8 + wobble3 * tw;
      const c3y = ty + (my - 0.5) * th * 1.0 + Math.sin(time * 1.7) * th * 0.03;
      const c3grad = cCtx.createRadialGradient(c3x, c3y, 0, c3x, c3y, tw * 0.18);
      c3grad.addColorStop(0, "rgba(255, 252, 235, 0.08)");
      c3grad.addColorStop(1, "rgba(255, 252, 235, 0)");
      cCtx.fillStyle = c3grad;
      cCtx.fillRect(0, 0, w, h);

      // Clip caustics to text
      cCtx.globalCompositeOperation = "destination-in";
      cCtx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      cCtx.textAlign = "center";
      cCtx.textBaseline = "middle";
      cCtx.fillStyle = "white";
      cCtx.fillText("Énouement", tx, ty);

      ctx.globalCompositeOperation = "screen";
      ctx.drawImage(clipCanvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();

      // 5. Diagonal glass reflection band
      ctx.save();
      const bandCanvas = document.createElement("canvas");
      bandCanvas.width = canvas.width;
      bandCanvas.height = canvas.height;
      const bCtx = bandCanvas.getContext("2d");
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bandCenter = tx + (mx - 0.5) * tw * 1.2;
      const bandY = ty;
      const bandWidth = tw * 0.12;
      const bandAngle = 135 * Math.PI / 180 + (mx - 0.5) * 0.2;

      bCtx.save();
      bCtx.translate(bandCenter, bandY);
      bCtx.rotate(bandAngle);
      const bandGrad = bCtx.createLinearGradient(-bandWidth * 2, 0, bandWidth * 2, 0);
      bandGrad.addColorStop(0, "rgba(255,255,255,0)");
      bandGrad.addColorStop(0.3, "rgba(255,255,255,0)");
      bandGrad.addColorStop(0.42, "rgba(255,255,255,0.04)");
      bandGrad.addColorStop(0.48, "rgba(255,250,240,0.08)");
      bandGrad.addColorStop(0.52, "rgba(255,250,240,0.06)");
      bandGrad.addColorStop(0.58, "rgba(255,255,255,0.03)");
      bandGrad.addColorStop(0.7, "rgba(255,255,255,0)");
      bandGrad.addColorStop(1, "rgba(255,255,255,0)");
      bCtx.fillStyle = bandGrad;
      bCtx.fillRect(-tw, -th, tw * 2, th * 2);
      bCtx.restore();

      // Clip band to text
      bCtx.globalCompositeOperation = "destination-in";
      bCtx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      bCtx.textAlign = "center";
      bCtx.textBaseline = "middle";
      bCtx.fillStyle = "white";
      bCtx.fillText("Énouement", tx, ty);

      ctx.globalCompositeOperation = "screen";
      ctx.drawImage(bandCanvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();

      // 6. Subtle edge highlight
      ctx.save();
      ctx.font = "italic 300 " + fontSize + "px 'Cormorant Garamond', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(255, 250, 235, 0.035)";
      ctx.lineWidth = 1;
      ctx.strokeText("Énouement", tx, ty);
      ctx.restore();

      glassRafRef.current = requestAnimationFrame(draw);
    };

    draw();
    setReady(true);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(glassRafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Mouse tracking
  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
        active: true,
      };
    };
    const onLeave = () => { mouseRef.current.active = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a08",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          cursor: "none",
          zIndex: 0,
        }}
      />
      <canvas
        ref={glassCanvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          pointerEvents: "none",
          marginTop: "28vh",
          opacity: ready ? 1 : 0,
          transition: "opacity 2s ease 0.5s",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 9,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#7a7264",
            marginBottom: 16,
          }}
        >
          Advisory Partners &middot; Est. 2026
        </div>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 17,
            fontStyle: "italic",
            color: "rgba(122, 114, 100, 0.7)",
            lineHeight: 1.55,
            maxWidth: 380,
            margin: "0 auto 32px",
          }}
        >
          Building at the intersection of
          <br />
          finance, AI, and venture.
        </p>
        <div
          style={{
            width: 280,
            height: 1,
            background: "rgba(255,255,255,0.06)",
            margin: "0 auto 32px",
          }}
        />
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 8,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#7a7264",
            marginBottom: 8,
          }}
        >
          Scroll to Explore
        </div>
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, rgba(122,114,100,0.4), transparent)",
            margin: "0 auto",
          }}
        />
      </div>
    </section>
  );
}
