"use client";

import { useState } from "react";
import Eyebrow from "../components/Eyebrow";
import GoldButton from "../components/GoldButton";
import FlowField from "../components/FlowField";
import GoldShimmerHeading from "../components/GoldShimmerHeading";

const fields = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "organisation", label: "Organisation", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your enquiry. We will be in touch shortly.");
  };

  return (
    <div style={{ position: "relative", overflow: "hidden", minHeight: "100vh", background: "#1a1712" }}>
      {/* Watermark */}
      <span
        style={{
          position: "absolute",
          bottom: -60,
          right: -20,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 360,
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
        <FlowField height={350} />
      </div>

      {/* Gold ambient glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(168,134,78,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      <section
        style={{
          padding: "120px 52px 80px",
          maxWidth: 640,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease both",
        }}
      >
        <Eyebrow style={{ color: "#7a7264" }}>Contact</Eyebrow>
        <GoldShimmerHeading as="h1" style={{ fontSize: 44, marginBottom: 12 }}>
          Get in Touch
        </GoldShimmerHeading>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 16,
            fontStyle: "italic",
            color: "#7a7264",
            lineHeight: 1.6,
            marginBottom: 48,
          }}
        >
          All enquiries are handled with complete confidentiality.
          We will respond within two business days.
        </p>

        <form onSubmit={handleSubmit}>
          {fields.map((field, i) => (
            <div
              key={field.name}
              style={{
                marginBottom: 32,
                animation: `enouementRise 0.8s ease ${0.3 + i * 0.15}s both`,
              }}
            >
              <label
                style={{
                  display: "block",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 9,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "#b0a890",
                  marginBottom: 8,
                }}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.10)",
                  padding: "10px 0",
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 15,
                  color: "#faf8f4",
                  outline: "none",
                  width: "100%",
                  borderRadius: 0,
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) =>
                  (e.target.style.borderBottomColor = "#8a6e3a")
                }
                onBlur={(e) =>
                  (e.target.style.borderBottomColor = "rgba(255,255,255,0.10)")
                }
              />
            </div>
          ))}

          {/* Message Field */}
          <div
            style={{
              marginBottom: 40,
              animation: "enouementRise 0.8s ease 0.9s both",
            }}
          >
            <label
              style={{
                display: "block",
                fontFamily: "'DM Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#b0a890",
                marginBottom: 8,
              }}
            >
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              required
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,0.10)",
                padding: "10px 0",
                fontFamily: "'EB Garamond', serif",
                fontSize: 15,
                color: "#faf8f4",
                outline: "none",
                width: "100%",
                resize: "vertical",
                borderRadius: 0,
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) =>
                (e.target.style.borderBottomColor = "#8a6e3a")
              }
              onBlur={(e) =>
                (e.target.style.borderBottomColor = "rgba(255,255,255,0.10)")
              }
            />
          </div>

          <GoldButton
            onClick={handleSubmit}
            style={{ animation: "enouementRise 0.8s ease 1.1s both" }}
          >
            {"Send Enquiry \u2192"}
          </GoldButton>
        </form>
      </section>

      {/* Contact Info */}
      <section
        style={{
          padding: "0 52px 80px",
          maxWidth: 640,
          position: "relative",
          zIndex: 1,
          animation: "enouementRise 1s ease 1.3s both",
        }}
      >
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 32 }}>
          <Eyebrow style={{ color: "#7a7264" }}>Alternatively</Eyebrow>
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 15,
              color: "#7a7264",
              lineHeight: 1.7,
            }}
          >
            For matters requiring immediate attention, please reach us by direct
            correspondence. All channels are monitored by principals only.
          </p>
        </div>
      </section>
    </div>
  );
}
