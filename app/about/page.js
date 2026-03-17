"use client";

import Eyebrow from "../components/Eyebrow";
import SectionHeading from "../components/SectionHeading";
import FilmGrain from "../components/FilmGrain";
import GoldShimmerHeading from "../components/GoldShimmerHeading";

const team = [
  {
    name: "Leadership",
    desc: "Our founding partners bring decades of experience across capital markets, restructuring, and strategic advisory.",
  },
  {
    name: "Analysts",
    desc: "A disciplined team trained in financial modelling, due diligence, and sector-specific research.",
  },
  {
    name: "Operations",
    desc: "Seamless coordination from engagement through to close \u2014 managed with the discretion our clients expect.",
  },
];

export default function About() {
  return (
    <div style={{ position: "relative", overflow: "hidden", minHeight: "100vh", background: "#1a1712" }}>
      {/* Watermark */}
      <span
        style={{
          position: "absolute",
          bottom: -80,
          left: -30,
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
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.55, pointerEvents: "none" }}>
        <FilmGrain height={400} />
      </div>

      {/* Gold ambient glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(ellipse 80% 60% at 60% 20%, rgba(168,134,78,0.06) 0%, transparent 60%)",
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
        <Eyebrow style={{ color: "#7a7264" }}>About Us</Eyebrow>
        <GoldShimmerHeading as="h1" style={{ fontSize: 44, marginBottom: 32 }}>
          Built on conviction,
          <br />
          <span style={{ fontStyle: "italic", color: "#7a7264" }}>
            sustained by trust
          </span>
        </GoldShimmerHeading>

        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 16,
            color: "#7a7264",
            lineHeight: 1.7,
            maxWidth: 600,
            marginBottom: 16,
          }}
        >
          {"\u00c9"}nouement Advisory Partners was founded in 2026 with a singular
          purpose: to provide private, deeply considered advisory to
          organisations navigating complex transitions.
        </p>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 16,
            color: "#7a7264",
            lineHeight: 1.7,
            maxWidth: 600,
          }}
        >
          We work with founders, boards, and family offices on matters
          requiring both analytical rigour and absolute discretion. Our
          engagements are selective {"\u2014"} we take only what we can commit to fully.
        </p>
      </section>

      {/* Divider */}
      <div style={{ margin: "0 52px", borderBottom: "1px solid rgba(255,255,255,0.06)" }} />

      {/* Team / Structure */}
      <section
        style={{
          padding: "64px 52px 80px",
          maxWidth: 860,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease 0.3s both",
        }}
      >
        <Eyebrow style={{ color: "#7a7264" }}>Our Structure</Eyebrow>
        <GoldShimmerHeading style={{ marginBottom: 32 }}>
          The Team
        </GoldShimmerHeading>

        {team.map((member, i) => (
          <div
            key={member.name}
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: "20px 0",
              animation: `enouementRise 0.8s ease ${0.7 + i * 0.3}s both`,
            }}
          >
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 20,
                fontWeight: 300,
                color: "#faf8f4",
                marginBottom: 6,
              }}
            >
              {member.name}
            </h3>
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: 15,
                color: "#7a7264",
                lineHeight: 1.6,
              }}
            >
              {member.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Philosophy quote */}
      <section
        style={{
          padding: "0 52px 80px",
          maxWidth: 860,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease 1.6s both",
        }}
      >
        <div
          style={{
            borderLeft: "1px solid #b8945a",
            paddingLeft: 24,
          }}
        >
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 17,
              fontStyle: "italic",
              color: "#7a7264",
              lineHeight: 1.65,
            }}
          >
            We do not seek to be the largest advisory firm. We seek to be the
            one our clients return to {"\u2014"} and the one they recommend in private.
          </p>
        </div>
      </section>
    </div>
  );
}
