"use client";

import { useEffect, useRef, useState } from "react";
import GoldButton from "./components/GoldButton";
import GhostButton from "./components/GhostButton";
import Eyebrow from "./components/Eyebrow";
import FlowField from "./components/FlowField";
import ProjectCards from "./components/ProjectCards";
import MetricsStrip from "./components/MetricsStrip";
import ParticleHero from "./components/ParticleHero";
import GoldShimmerHeading from "./components/GoldShimmerHeading";
import ScrollErosion from "./components/ScrollErosion";
import MorphingRule from "./components/MorphingRule";

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

export default function Home() {
  const [s1Ref, s1Vis] = useScrollReveal();
  const [s2Ref, s2Vis] = useScrollReveal();
  const [s3Ref, s3Vis] = useScrollReveal();
  const [s4Ref, s4Vis] = useScrollReveal();
  const [s5Ref, s5Vis] = useScrollReveal();
  const [s6Ref, s6Vis] = useScrollReveal();

  return (
    <div style={{ position: "relative", background: "#1a1712" }}>

      {/* SECTION 1 — Particle Hero */}
      <ParticleHero />

      {/* Subtle divider */}
      <div style={{ margin: "0 52px", borderBottom: "1px solid rgba(255,255,255,0.04)" }} />

      {/* SECTION 2 — Principles (Dark panel with terrain) */}
      <ScrollErosion>
      <section
        ref={s1Ref}
        style={{
          background: "#1a1712",
          backgroundImage: "radial-gradient(ellipse 80% 60% at 20% 100%, rgba(168,134,78,0.10) 0%, transparent 60%)",
          padding: "80px 52px 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 860, position: "relative", zIndex: 1 }}>
          <Eyebrow style={{ color: "#7a7264" }}>What We Believe</Eyebrow>
          <GoldShimmerHeading
            style={{
              marginBottom: 40,
              opacity: s1Vis ? 1 : 0,
              transform: s1Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease",
            }}
          >
            Guiding Principles
          </GoldShimmerHeading>

          {[
            { title: "Precision", desc: "Every engagement is crafted with meticulous attention to detail and rigorous analytical discipline." },
            { title: "Discretion", desc: "We operate with the confidentiality and restraint expected of a trusted long-term partner." },
            { title: "Quiet Authority", desc: "Our work speaks through outcomes \u2014 measured, deliberate, and lasting in its impact." },
          ].map((item, i) => (
            <div
              key={item.title}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                padding: "20px 0",
                opacity: s1Vis ? 1 : 0,
                transform: s1Vis ? "none" : "translateY(9px)",
                transition: `all 0.8s ease ${0.2 + i * 0.15}s`,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 22,
                  fontWeight: 300,
                  color: "#faf8f4",
                  marginBottom: 6,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 15,
                  color: "#7a7264",
                  lineHeight: 1.65,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.85, pointerEvents: "none" }}>
          <FlowField height={300} />
        </div>
      </section>
      </ScrollErosion>

      {/* SECTION 3 — Metrics Strip (Dark) */}
      <section
        ref={s2Ref}
        style={{
          background: "#1a1712",
          padding: "0 52px 60px",
        }}
      >
        <div style={{ maxWidth: 1100 }}>
          <MetricsStrip />
        </div>
      </section>

      <MorphingRule />

      {/* SECTION 4 — Projects (Dark) */}
      <ScrollErosion>
      <section
        ref={s3Ref}
        style={{
          background: "#1a1712",
          backgroundImage: "radial-gradient(ellipse 90% 50% at 80% 20%, rgba(168,134,78,0.06) 0%, transparent 60%)",
          padding: "80px 52px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            bottom: -40,
            left: -30,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 340,
            fontWeight: 300,
            fontStyle: "italic",
            color: "rgba(168,134,78,0.03)",
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          {"\u00c9"}
        </span>

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.5, pointerEvents: "none" }}>
          <FlowField height={250} />
        </div>

        <div style={{ maxWidth: 860, position: "relative", zIndex: 1 }}>
          <Eyebrow style={{ color: "#7a7264" }}>Portfolio</Eyebrow>
          <GoldShimmerHeading
            style={{
              marginBottom: 40,
              opacity: s3Vis ? 1 : 0,
              transform: s3Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease",
            }}
          >
            What We{"\u2019"}re Building
          </GoldShimmerHeading>

          <ProjectCards />
        </div>
      </section>
      </ScrollErosion>

      <MorphingRule />

      {/* SECTION 5 — Services Overview (Dark) */}
      <section
        ref={s4Ref}
        style={{
          background: "#1a1712",
          backgroundImage: "radial-gradient(ellipse 70% 50% at 30% 80%, rgba(168,134,78,0.08) 0%, transparent 60%)",
          padding: "80px 52px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.45, pointerEvents: "none" }}>
          <FlowField height={220} />
        </div>

        <div style={{ maxWidth: 860, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 64, position: "relative", zIndex: 1 }}>
          <Eyebrow style={{ color: "#7a7264" }}>What We Do</Eyebrow>
          <GoldShimmerHeading
            style={{
              marginBottom: 40,
              opacity: s4Vis ? 1 : 0,
              transform: s4Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease",
            }}
          >
            Advisory Services
          </GoldShimmerHeading>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 32 }}>
            {[
              { title: "Strategic Advisory", desc: "Long-term positioning and market entry for organisations at inflection points." },
              { title: "M&A Advisory", desc: "Buy-side and sell-side mandates across the lower mid-market." },
              { title: "Capital Raising", desc: "Equity and debt structuring for growth-stage and established businesses." },
              { title: "Restructuring", desc: "Operational and financial restructuring with decisive, quiet coordination." },
            ].map((s, i) => (
              <div
                key={s.title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  padding: "28px 32px",
                  borderRadius: 0,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
                  opacity: s4Vis ? 1 : 0,
                  transform: s4Vis ? "none" : "translateY(12px)",
                  transition: `all 0.8s ease ${0.1 + i * 0.12}s`,
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 20,
                    fontWeight: 300,
                    color: "#faf8f4",
                    marginBottom: 8,
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 14,
                    color: "#7a7264",
                    lineHeight: 1.6,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MorphingRule />

      {/* SECTION 6 — Closing / CTA (Dark) */}
      <section
        ref={s5Ref}
        style={{
          background: "#1a1712",
          backgroundImage: "radial-gradient(ellipse 80% 60% at 80% 0%, rgba(168,134,78,0.08) 0%, transparent 60%)",
          padding: "80px 52px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.55, pointerEvents: "none" }}>
          <FlowField height={200} />
        </div>

        <div style={{ maxWidth: 640, position: "relative", zIndex: 1 }}>
          <Eyebrow style={{ color: "#7a7264" }}>Engagement</Eyebrow>
          <GoldShimmerHeading
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              lineHeight: 1.15,
              marginBottom: 20,
              opacity: s5Vis ? 1 : 0,
              transform: s5Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease",
            }}
          >
            Begin a Conversation
          </GoldShimmerHeading>
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 16,
              fontStyle: "italic",
              color: "#7a7264",
              lineHeight: 1.65,
              marginBottom: 40,
              maxWidth: 480,
              opacity: s5Vis ? 1 : 0,
              transform: s5Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease 0.15s",
            }}
          >
            Our engagements begin with a confidential conversation. If you
            believe we may be well-suited, we welcome you to reach out.
          </p>
          <div
            style={{
              opacity: s5Vis ? 1 : 0,
              transform: s5Vis ? "none" : "translateY(9px)",
              transition: "all 0.8s ease 0.3s",
            }}
          >
            <GoldButton href="/contact">{"Contact Us \u2192"}</GoldButton>
          </div>
        </div>
      </section>

      {/* FOOTER (Void) */}
      <footer
        ref={s6Ref}
        style={{
          background: "#111009",
          padding: "48px 52px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "#b0a890",
                marginBottom: 4,
              }}
            >
              {"\u00c9"}nouement Advisory Partners
            </div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 7,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#7a7264",
              }}
            >
              Est. 2026
            </div>
          </div>
          <div
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 13,
              fontStyle: "italic",
              color: "#7a7264",
            }}
          >
            Precision. Discretion. Quiet Authority.
          </div>
        </div>
      </footer>
    </div>
  );
}
