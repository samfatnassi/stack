"use client";
import { useState } from "react";

const categories = ["FEATURED", "AI PRODUCTS", "SAAS", "E-COMMERCE"];

const projects = [
  {
    cat: "FEATURED",
    name: "NeuralDoc",
    type: "AI Document Intelligence Platform",
    color: "#1e3a8a",
    accent: "#00d4ff",
    tags: ["Claude AI", "Next.js", "AWS"],
    desc: "Automated contract analysis reducing review time by 80% for a Fortune 500 legal firm.",
  },
  {
    cat: "FEATURED",
    name: "FlowMetrics",
    type: "Real-time Analytics SaaS",
    color: "#3730a3",
    accent: "#818cf8",
    tags: ["React", "Supabase", "Vercel"],
    desc: "A developer-focused analytics dashboard now serving 12,000+ monthly active users.",
  },
  {
    cat: "SAAS",
    name: "ClearHire",
    type: "AI Recruiting Platform",
    color: "#0f172a",
    accent: "#34d399",
    tags: ["GPT-4", "Node.js", "PostgreSQL"],
    desc: "End-to-end hiring automation that cut time-to-hire by 60% for a 500-person company.",
  },
  {
    cat: "AI PRODUCTS",
    name: "AskBase",
    type: "RAG Knowledge Assistant",
    color: "#1e1b4b",
    accent: "#f59e0b",
    tags: ["Anthropic API", "LangChain", "Pinecone"],
    desc: "Internal knowledge base chatbot deployed to 3,000 employees at a global consultancy.",
  },
];

export default function Work() {
  const [active, setActive] = useState("FEATURED");

  const filtered =
    active === "FEATURED"
      ? projects
      : projects.filter((p) => p.cat === active);

  return (
    <section id="work" style={{ padding: "6rem 1.5rem" }} className="section-bg-dark">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              color: "var(--cyan)",
              marginBottom: "1rem",
              textTransform: "uppercase",
            }}
          >
            SEE OUR WORK
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              letterSpacing: "-0.02em",
              marginBottom: "1rem",
            }}
          >
            Featured Projects
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            We create custom B2B, B2C and SaaS solutions optimised for
            performance, engagement and growth.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              style={{
                padding: "0.5rem 1.25rem",
                border: `1.5px solid ${active === c ? "var(--cyan)" : "rgba(255,255,255,0.15)"}`,
                background: active === c ? "rgba(0,212,255,0.1)" : "transparent",
                color: active === c ? "var(--cyan)" : "rgba(255,255,255,0.6)",
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                cursor: "pointer",
                borderRadius: 4,
                transition: "all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filtered.map((p) => (
            <div
              key={p.name}
              className="card"
              style={{
                borderRadius: 8,
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              {/* Visual placeholder */}
              <div
                style={{
                  height: 200,
                  background: `linear-gradient(135deg, ${p.color}, rgba(8,14,42,0.8))`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "flex-end",
                  padding: "1.5rem",
                  position: "relative",
                  borderBottom: `2px solid ${p.accent}`,
                }}
              >
                {/* Mock browser chrome */}
                <div
                  style={{
                    position: "absolute",
                    top: "1rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "80%",
                    height: "70%",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 6,
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: p.accent, opacity: 0.8 }}>
                    {p.name}.app
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "white",
                    lineHeight: 1,
                  }}
                >
                  {p.name}
                </span>
              </div>

              <div style={{ padding: "1.5rem" }}>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", marginBottom: "0.5rem" }}>
                  {p.type}
                </p>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.6, marginBottom: "1rem" }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {p.tags.map((t) => (
                    <span key={t} className="code-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <button
            className="btn-outline"
            style={{ borderRadius: 4 }}
          >
            LOAD MORE EXAMPLES ↓
          </button>
        </div>
      </div>
    </section>
  );
}
