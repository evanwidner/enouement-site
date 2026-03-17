"use client";

import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import Card from "../components/Card";
import StatusPip from "../components/StatusPip";
import GoldButton from "../components/GoldButton";
import BreathingFog from "../components/BreathingFog";
import GoldShimmerHeading from "../components/GoldShimmerHeading";

const services = [
  {
    title: "Strategic Advisory",
    desc: "Long-term positioning, market entry strategy, and competitive landscape analysis for organisations at inflection points.",
    status: "complete",
  },
  {
    title: "M&A Advisory",
    desc: "Buy-side and sell-side mandates with a focus on lower mid-market transactions. Full lifecycle from origination through close.",
    status: "complete",
  },
  {
    title: "Capital Raising",
    desc: "Equity and debt structuring for growth-stage and established businesses. Private placement and institutional introduction.",
    status: "complete",
  },
  {
    title: "Restructuring",
    desc: "Operational and financial restructuring for businesses requiring decisive intervention and quiet coordination.",
    status: "pending",
  },
  {
    title: "Board Advisory",
    desc: "Independent counsel to boards and family offices on governance, succession planning, and fiduciary matters.",
    status: "pending",
  },
];

export default function Services() {
  return (
    <div style={{ position: "relative", overflow: "hidden", minHeight: "100vh", background: "#1a1712" }}>
      {/* Watermark */}
      <span
        style={{
          position: "absolute",
          top: 60,
          right: -60,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 380,
          fontWeight: 300,
          fontStyle: "italic",
          color: "rgba(168,134,78,0.03)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {"\u00c9"}
      </span>

      {/* Perlin Terrain Background */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.5, pointerEvents: "none" }}>
        <BreathingFog height={350} />
      </div>

      {/* Gold ambient glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(ellipse 70% 50% at 30% 70%, rgba(168,134,78,0.07) 0%, transparent 60%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* Hero */}
      <section
        style={{
          padding: "120px 52px 64px",
          maxWidth: 860,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease both",
        }}
      >
        <Eyebrow style={{ color: "#7a7264" }}>What We Do</Eyebrow>
        <GoldShimmerHeading as="h1" style={{ fontSize: 44, marginBottom: 12 }}>
          Services
        </GoldShimmerHeading>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 16,
            color: "#7a7264",
            fontStyle: "italic",
            lineHeight: 1.6,
            maxWidth: 540,
          }}
        >
          Selective engagements across advisory, capital, and restructuring {"\u2014"}
          each delivered with precision and discretion.
        </p>
      </section>

      {/* Divider */}
      <div style={{ margin: "0 52px", borderBottom: "1px solid rgba(255,255,255,0.06)" }} />

      {/* Services List */}
      <section
        style={{
          padding: "64px 52px 80px",
          maxWidth: 860,
          position: "relative",
          zIndex: 1,
        }}
      >
        {services.map((service, i) => (
          <div
            key={service.title}
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: "24px 0",
              display: "flex",
              alignItems: "flex-start",
              gap: 16,
              animation: `enouementRise 0.8s ease ${0.3 + i * 0.2}s both`,
            }}
          >
            <StatusPip status={service.status} style={{ marginTop: 8 }} />
            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 21,
                  fontWeight: 300,
                  color: "#faf8f4",
                  marginBottom: 6,
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 15,
                  color: "#7a7264",
                  lineHeight: 1.6,
                }}
              >
                {service.desc}
              </p>
            </div>
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 8,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#b0a890",
                marginTop: 6,
                whiteSpace: "nowrap",
              }}
            >
              {service.status === "complete" ? "Active" : "By Enquiry"}
            </span>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "0 52px 80px",
          maxWidth: 860,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease 1.5s both",
        }}
      >
        <Card>
          <Eyebrow style={{ color: "#7a7264" }}>Engagement</Eyebrow>
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 16,
              color: "#7a7264",
              lineHeight: 1.6,
              marginBottom: 24,
            }}
          >
            Our engagements begin with a confidential conversation. If you
            believe we may be well-suited, we welcome you to reach out.
          </p>
          <GoldButton href="/contact">{"Begin a Conversation \u2192"}</GoldButton>
        </Card>
      </section>
    </div>
  );
}
