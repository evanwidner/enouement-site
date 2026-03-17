"use client";

import { useState, useRef } from "react";
import Eyebrow from "./Eyebrow";
import StatusPip from "./StatusPip";

const projects = [
  {
    id: "streamline",
    title: "Streamline",
    subtitle: "Workflow Automation Platform",
    desc: "End-to-end process orchestration for mid-market advisory. Automates CIM generation, data room preparation, and buyer outreach with institutional-grade compliance controls.",
    status: "complete",
    metrics: ["42% faster close", "180+ deals processed", "Zero compliance gaps"],
    tags: ["Automation", "Advisory", "Compliance"],
  },
  {
    id: "autocim",
    title: "AutoCIM",
    subtitle: "Confidential Information Memorandum Studio",
    desc: "AI-powered CIM generation that transforms raw data rooms into polished, investor-ready documents. Maintains Énouement\u2019s typographic standards throughout every output.",
    status: "pending",
    metrics: ["8hr → 45min", "Brand-consistent output", "Multi-format export"],
    tags: ["AI/ML", "Documents", "Brand"],
  },
  {
    id: "visualizations",
    title: "Market Visualizations",
    subtitle: "Real-time Data Narratives",
    desc: "Bespoke data visualization suite for board presentations and investor materials. Renders complex market dynamics into clear, authoritative visual narratives.",
    status: "pending",
    metrics: ["Real-time feeds", "20+ chart types", "White-label ready"],
    tags: ["Data", "Visualization", "Presentations"],
  },
];

export default function ProjectCards() {
  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {projects.map((project, i) => {
        const isActive = activeId === project.id;
        const isHovered = hoveredId === project.id;

        return (
          <div
            key={project.id}
            onClick={() => setActiveId(isActive ? null : project.id)}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: isActive ? "28px 0 32px" : "22px 0",
              cursor: "pointer",
              transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              animation: `enouementRise 0.8s ease ${0.3 + i * 0.15}s both`,
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <StatusPip status={project.status} />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: isActive ? 26 : 22,
                  fontWeight: 300,
                  color: isHovered || isActive ? "#faf8f4" : "#b0a890",
                  flex: 1,
                  transition: "all 0.4s ease",
                  lineHeight: 1.2,
                }}
              >
                {project.title}
              </h3>
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 8,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#b0a890",
                  transition: "color 0.3s ease",
                }}
              >
                {project.status === "complete" ? "Live" : "In Development"}
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 20,
                  fontWeight: 300,
                  color: "#b0a890",
                  transform: isActive ? "rotate(45deg)" : "rotate(0deg)",
                  transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  width: 20,
                  textAlign: "center",
                }}
              >
                +
              </span>
            </div>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: 14,
                fontStyle: "italic",
                color: "#7a7264",
                marginTop: 4,
                paddingLeft: 18,
              }}
            >
              {project.subtitle}
            </p>

            {/* Expanded content */}
            <div
              style={{
                maxHeight: isActive ? 400 : 0,
                overflow: "hidden",
                transition: "max-height 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease",
                opacity: isActive ? 1 : 0,
              }}
            >
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 15,
                  color: "#7a7264",
                  lineHeight: 1.65,
                  marginTop: 16,
                  paddingLeft: 18,
                  maxWidth: 600,
                }}
              >
                {project.desc}
              </p>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginTop: 16,
                  paddingLeft: 18,
                  flexWrap: "wrap",
                }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 8,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#7a7264",
                      border: "1px solid rgba(255,255,255,0.08)",
                      padding: "5px 10px",
                      borderRadius: 0,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project metrics */}
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  marginTop: 20,
                  paddingLeft: 18,
                  flexWrap: "wrap",
                }}
              >
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 9,
                      letterSpacing: "0.12em",
                      color: "#b8945a",
                    }}
                  >
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
