"use client";

import { useEffect, useRef, useState } from "react";

const VERT = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform float uTime;
uniform float uProgress;
uniform vec2 uResolution;

// Gold palette
vec3 goldDark = vec3(0.54, 0.43, 0.23);
vec3 goldMid = vec3(0.72, 0.58, 0.35);
vec3 goldBright = vec3(0.92, 0.78, 0.45);
vec3 molten = vec3(1.0, 0.85, 0.4);
vec3 bg = vec3(0.067, 0.063, 0.035);

// Noise functions
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0-2.0*f);
  float a = hash(i);
  float b = hash(i + vec2(1.0,0.0));
  float c = hash(i + vec2(0.0,1.0));
  float d = hash(i + vec2(1.0,1.0));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for(int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.0;
    a *= 0.5;
  }
  return v;
}

// SDF for É character (simplified approximation)
float sdE(vec2 p) {
  p.x -= 0.02;
  // Vertical bar
  float d = length(vec2(max(abs(p.x + 0.15) - 0.04, 0.0), max(abs(p.y) - 0.28, 0.0)));
  // Top bar
  float d2 = length(vec2(max(abs(p.x) - 0.15, 0.0), max(abs(p.y - 0.24) - 0.04, 0.0)));
  d = min(d, d2);
  // Middle bar
  float d3 = length(vec2(max(abs(p.x - 0.02) - 0.12, 0.0), max(abs(p.y + 0.01) - 0.035, 0.0)));
  d = min(d, d3);
  // Bottom bar
  float d4 = length(vec2(max(abs(p.x) - 0.15, 0.0), max(abs(p.y + 0.24) - 0.04, 0.0)));
  d = min(d, d4);
  // Accent
  float d5 = length(vec2(max(abs(p.x + 0.02) - 0.08, 0.0), max(abs(p.y - 0.38) - 0.025, 0.0)));
  float accent = d5 - 0.01;
  d = min(d, accent);
  return d - 0.015;
}

// Raymarching scene
float map(vec3 p, float time) {
  vec2 ep = p.xz;
  float letterDist = sdE(ep);
  float height = -letterDist * 2.0;
  float terrain = fbm(ep * 3.0 + time * 0.3) * 0.15;
  float shape = p.y - height - terrain * smoothstep(0.1, -0.05, letterDist);
  return shape;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - uResolution * 0.5) / min(uResolution.x, uResolution.y);
  
  float t = uTime;
  float prog = uProgress;
  
  // Camera
  vec3 ro = vec3(0.0, 0.7 + sin(t*0.3)*0.1, -0.9 + prog * 0.3);
  vec3 ta = vec3(0.0, 0.0, 0.0);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0,1.0,0.0)));
  vec3 vv = normalize(cross(uu, ww));
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.5 * ww);
  
  vec3 col = bg;
  
  // Raymarch
  float totalDist = 0.0;
  float hit = 0.0;
  vec3 p;
  for(int i = 0; i < 64; i++) {
    p = ro + rd * totalDist;
    float d = map(p, t);
    if(d < 0.002) { hit = 1.0; break; }
    if(totalDist > 4.0) break;
    totalDist += d * 0.7;
  }
  
  if(hit > 0.0) {
    // Normal
    vec2 e = vec2(0.001, 0.0);
    vec3 n = normalize(vec3(
      map(p + e.xyy, t) - map(p - e.xyy, t),
      map(p + e.yxy, t) - map(p - e.yxy, t),
      map(p + e.yyx, t) - map(p - e.yyx, t)
    ));
    
    // Molten effect
    float moltenFactor = fbm(p.xz * 8.0 - t * 0.5);
    float heat = smoothstep(0.3, 0.7, moltenFactor) * prog;
    
    // Lighting
    vec3 lightDir = normalize(vec3(0.5, 0.8, -0.3));
    float diff = max(dot(n, lightDir), 0.0);
    float spec = pow(max(dot(reflect(-lightDir, n), -rd), 0.0), 32.0);
    
    // Color mixing
    vec3 baseCol = mix(goldDark, goldMid, diff);
    baseCol += spec * goldBright * 0.5;
    baseCol = mix(baseCol, molten, heat * 0.6);
    
    // Edge glow
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
    baseCol += fresnel * goldBright * 0.3;
    
    // Glow emission from hot areas
    float glow = smoothstep(0.5, 0.8, moltenFactor) * prog;
    baseCol += glow * molten * 0.4;
    
    col = baseCol;
  }
  
  // Ambient glow at bottom
  float ambientGlow = exp(-length(uv - vec2(0.0, -0.3)) * 2.0) * 0.15 * prog;
  col += ambientGlow * goldMid;
  
  // Vignette
  float vig = 1.0 - length(uv) * 0.6;
  col *= vig;
  
  // Fade progress
  col = mix(bg, col, smoothstep(0.0, 0.3, prog));
  
  gl_FragColor = vec4(col, 1.0);
}`;

export default function RaymarchedLoading() {
  const canvasRef = useRef(null);
  const [done, setDone] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) { setDone(true); return; }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // Compile shaders
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // Full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "uTime");
    const uProgress = gl.getUniformLocation(prog, "uProgress");
    const uRes = gl.getUniformLocation(prog, "uResolution");

    const start = performance.now();
    const duration = 4000;

    const render = () => {
      const elapsed = performance.now() - start;
      progressRef.current = Math.min(elapsed / duration, 1);
      const t = elapsed / 1000;

      gl.uniform1f(uTime, t);
      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (progressRef.current >= 1) {
        setTimeout(() => setDone(true), 800);
      } else {
        requestAnimationFrame(render);
      }
    };
    requestAnimationFrame(render);

    return () => window.removeEventListener("resize", resize);
  }, []);

  if (done) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "#111009",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 0.8s ease",
        opacity: done ? 0 : 1,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
      {/* Overlay text */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          animation: "enouementAppear 1.5s ease both",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 9,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#b0a890",
            marginTop: 20,
          }}
        >
          Énouement Advisory Partners
        </div>
      </div>
    </div>
  );
}
