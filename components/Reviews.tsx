"use client";
import { useState } from "react";

const reviews = [
  {
    name: "Sarah Chen",
    title: "CTO at NeuralBase",
    company: "NeuralBase",
    text: "BlueStack integrated Claude AI into our platform in 6 weeks. Traffic grew by over 200% and we're now attracting significantly more qualified enterprise leads.",
    highlight: "200% traffic growth",
    stars: 5,
  },
  {
    name: "James Okafor",
    title: "VP of Engineering at Flowmatic",
    company: "Flowmatic",
    text: "The team's depth in AI and cloud architecture is exceptional. They rebuilt our entire backend, cutting infrastructure costs by 40% while doubling throughput.",
    highlight: "40% cost reduction",
    stars: 5,
  },
  {
    name: "Priya Nair",
    title: "Head of Product at ClearHire",
    company: "ClearHire",
    text: "What sets BlueStack apart is their strategic thinking. They didn't just build what we asked — they challenged our assumptions and delivered something far better.",
    highlight: "Delivered beyond expectations",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    title: "Founder at AskBase",
    company: "AskBase",
    text: "Our RAG knowledge assistant went from prototype to production in 8 weeks. The Anthropic API integration is flawless and our users love it.",
    highlight: "Prototype to production in 8 weeks",
    stars: 5,
  },
];

export default function Reviews() {
  const [active, setActive] = useState(0);
  const r = reviews[active];

  return (
    <section id="reviews" style={{ padding: "6rem 1.5rem" }} className="section-bg-mid">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="reviews-grid"
        >
          {/* Left: active review */}
          <div>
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
              WHAT OUR CLIENTS LOVE ABOUT OUR WORK
            </p>

            <blockquote
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.85)",
                margin: "0 0 1.5rem",
                fontStyle: "italic",
              }}
            >
              "{r.text}"
            </blockquote>

            <p
              style={{
                color: "var(--cyan)",
                fontWeight: 600,
                fontSize: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              → {r.highlight}
            </p>

            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              {/* Avatar placeholder */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #2563eb, #6366f1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: "white",
                  flexShrink: 0,
                }}
              >
                {r.name[0]}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    color: "white",
                    fontSize: "0.95rem",
                  }}
                >
                  {r.name}
                </div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)" }}>
                  {r.title}
                </div>
              </div>
            </div>

            {/* Dots */}
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "2rem" }}>
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: i === active ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === active ? "var(--cyan)" : "rgba(255,255,255,0.2)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: review cards list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {reviews.map((rev, i) => (
              <div
                key={rev.name}
                className="testimonial-card"
                onClick={() => setActive(i)}
                style={{
                  padding: "1.25rem 1.5rem",
                  borderRadius: 8,
                  cursor: "pointer",
                  opacity: i === active ? 1 : 0.5,
                  transform: i === active ? "translateX(0)" : "translateX(-8px)",
                  transition: "all 0.3s",
                  borderLeft: i === active ? "3px solid var(--cyan)" : "3px solid transparent",
                }}
              >
                <div style={{ display: "flex", gap: 2, marginBottom: "0.5rem" }}>
                  {[...Array(rev.stars)].map((_, si) => (
                    <span key={si} className="star" style={{ fontSize: "0.8rem" }}>★</span>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "white",
                    marginBottom: "0.2rem",
                  }}
                >
                  {rev.name}
                </div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)" }}>
                  {rev.title}
                </div>
              </div>
            ))}

            {/* Rating box */}
            <div
              style={{
                marginTop: "0.5rem",
                padding: "1.25rem 1.5rem",
                background: "linear-gradient(135deg, #1e3a8a, #3730a3)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div>
                <div style={{ display: "flex", gap: 3, marginBottom: "0.3rem" }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="star" style={{ fontSize: "1rem" }}>★</span>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "white",
                  }}
                >
                  4.9
                </div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
                  34 REVIEWS ON DESIGNRUSH
                </div>
              </div>
              <a
                href="#"
                style={{
                  marginLeft: "auto",
                  color: "var(--cyan)",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                VIEW ALL REVIEWS ›
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .reviews-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
