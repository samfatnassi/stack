"use client";
import { useState } from "react";

const cases = [
  {
    client: "HP Enterprise",
    logo: "hp",
    bg: "#0f172a",
    challenge: "HP needed to implement a global AI-powered support platform across 40 countries.",
    metric1: { value: "40M+", label: "Users onboarded" },
    metric2: { value: "62%", label: "Ticket deflection" },
    tags: ["Claude AI", "AWS Lambda", "React"],
  },
  {
    client: "Xerox",
    logo: "xerox",
    bg: "#1a0a00",
    challenge: "Xerox needed to modernise their legacy document workflow for enterprise clients.",
    metric1: { value: "3×", label: "Processing speed" },
    metric2: { value: "$2.1M", label: "Annual savings" },
    tags: ["Node.js", "PostgreSQL", "GCP"],
  },
  {
    client: "FieldEdge",
    logo: "fieldedge",
    bg: "#001a0f",
    challenge: "FieldEdge needed a real-time mobile-first platform for 8,000 field service technicians.",
    metric1: { value: "8K+", label: "Daily active users" },
    metric2: { value: "45%", label: "Faster job completion" },
    tags: ["Next.js", "Supabase", "Expo"],
  },
];

export default function CaseStudies() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="cases" style={{ padding: "6rem 1.5rem", background: "#e8f4ff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              color: "#2563eb",
              marginBottom: "1rem",
              textTransform: "uppercase",
            }}
          >
            CASE STUDIES
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              letterSpacing: "-0.02em",
              color: "#080e2a",
              marginBottom: "0.75rem",
            }}
          >
            From Concept To Market
          </h2>
          <p style={{ color: "#1e3a8a", maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
            We engineer projects for{" "}
            <span style={{ color: "#2563eb", fontWeight: 600 }}>Superior Performance</span>
          </p>
        </div>

        {/* Cases */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {cases.map((c, i) => (
            <div key={c.client} style={{ borderRadius: 8, overflow: "hidden" }}>
              {/* Toggle header */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  background: c.bg,
                  border: "none",
                  cursor: "pointer",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "white",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {c.client}
                </span>
                <span style={{ color: "#00d4ff", fontSize: "1.25rem" }}>
                  {open === i ? "▲ CLOSE" : "▼ VIEW"}
                </span>
              </button>

              {/* Expanded */}
              {open === i && (
                <div
                  style={{
                    background: "#f0f7ff",
                    padding: "2rem",
                  }}
                >
                  <p
                    style={{
                      color: "#080e2a",
                      fontSize: "1rem",
                      lineHeight: 1.7,
                      marginBottom: "1.75rem",
                      maxWidth: 600,
                    }}
                  >
                    {c.challenge}
                  </p>

                  <p
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      color: "#2563eb",
                      marginBottom: "1rem",
                    }}
                  >
                    IN 6 MONTHS, WE ACHIEVED:
                  </p>

                  <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                    {[c.metric1, c.metric2].map((m) => (
                      <div key={m.label}>
                        <div
                          style={{
                            fontFamily: "'Syne', sans-serif",
                            fontWeight: 800,
                            fontSize: "3rem",
                            color: "#2563eb",
                            lineHeight: 1,
                          }}
                        >
                          {m.value}
                        </div>
                        <div style={{ color: "#1e3a8a", fontSize: "0.85rem", marginTop: "0.25rem" }}>
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.75rem",
                          background: "rgba(37,99,235,0.1)",
                          border: "1px solid rgba(37,99,235,0.25)",
                          color: "#2563eb",
                          padding: "0.2rem 0.6rem",
                          borderRadius: 4,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
