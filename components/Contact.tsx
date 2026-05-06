"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "6rem 1.5rem",
        background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.2) 0%, transparent 70%), #080e2a",
      }}
    >
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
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
          LET'S GROW YOUR BRAND
        </p>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: "1rem",
          }}
        >
          Ready to Build
          <br />
          <span className="gradient-text">Something Remarkable?</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "3rem", maxWidth: 480, margin: "0 auto 3rem" }}>
          Tell us about your project and we'll get back to you within 24 hours with a tailored strategy and quote.
        </p>

        {sent ? (
          <div
            style={{
              padding: "3rem",
              background: "rgba(0,212,255,0.08)",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: 12,
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.5rem", marginBottom: "0.5rem" }}>
              Message received!
            </h3>
            <p style={{ color: "rgba(255,255,255,0.6)" }}>
              We'll reach out within 24 hours to discuss your project.
            </p>
          </div>
        ) : (
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: "2.5rem",
              textAlign: "left",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }} className="form-grid">
              {[
                { key: "name", label: "Your Name", placeholder: "Alex Johnson" },
                { key: "email", label: "Email Address", placeholder: "alex@company.com" },
              ].map((f) => (
                <div key={f.key}>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      letterSpacing: "0.1em",
                      color: "rgba(255,255,255,0.6)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {f.label.toUpperCase()}
                  </label>
                  <input
                    type={f.key === "email" ? "email" : "text"}
                    placeholder={f.placeholder}
                    value={(form as any)[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1rem",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 6,
                      color: "white",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                    }}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.6)",
                  marginBottom: "0.5rem",
                }}
              >
                COMPANY (OPTIONAL)
              </label>
              <input
                type="text"
                placeholder="Your company name"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                style={{
                  width: "100%",
                  padding: "0.875rem 1rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6,
                  color: "white",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.6)",
                  marginBottom: "0.5rem",
                }}
              >
                TELL US ABOUT YOUR PROJECT
              </label>
              <textarea
                rows={4}
                placeholder="We need an AI chatbot integrated into our platform..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  width: "100%",
                  padding: "0.875rem 1rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6,
                  color: "white",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </div>

            <button
              onClick={handleSubmit}
              className="btn-primary"
              style={{ width: "100%", borderRadius: 6, fontSize: "0.9rem", justifyContent: "center" }}
            >
              REQUEST A QUOTE ›
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
