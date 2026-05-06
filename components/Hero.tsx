"use client";

export default function Hero() {
  return (
    <section
      className="hero-bg noise relative min-h-screen flex flex-col justify-center grid-lines"
      style={{ paddingTop: "7rem", paddingBottom: "4rem" }}
    >
      {/* Decorative orbs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "-8%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div className="fade-up delay-1 flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
          <span className="code-badge">v2.0 — AI-FIRST AGENCY</span>
        </div>

        {/* Headline */}
        <h1
          className="fade-up delay-2 hero-headline"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1.5rem",
            maxWidth: 800,
          }}
        >
          WE BUILD{" "}
          <span className="gradient-text">AI-POWERED</span>
          <br />
          DIGITAL PRODUCTS
        </h1>

        {/* Subheadline */}
        <p
          className="fade-up delay-3"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "rgba(255,255,255,0.7)",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          We're a world-class development agency building AI integrations,
          cloud architectures, custom SaaS products & digital strategies to
          grow your company online.
        </p>

        {/* CTA buttons */}
        <div className="fade-up delay-4 flex flex-wrap gap-4" style={{ marginBottom: "4rem" }}>
          <a
            href="#contact"
            className="btn-primary"
            style={{ borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            REQUEST A QUOTE <span style={{ fontSize: "1.1rem" }}>›</span>
          </a>
          <a
            href="#work"
            className="btn-outline"
            style={{ borderRadius: 4, textDecoration: "none" }}
          >
            SEE OUR WORK
          </a>
        </div>

        {/* Trust badges */}
        <div
          className="fade-up delay-5 flex flex-wrap items-center gap-6"
          style={{
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", gap: 3 }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} className="star" style={{ fontSize: "1.1rem" }}>★</span>
              ))}
            </div>
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>
              5 Star DesignRush Reviews
            </span>
          </div>

          <div
            style={{
              width: 1,
              height: 40,
              background: "rgba(255,255,255,0.15)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }}>
              BEST DEV AGENCY OF 2025
            </span>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "white",
              }}
            >
              TechCrunch
            </span>
          </div>

          <div
            style={{
              width: 1,
              height: 40,
              background: "rgba(255,255,255,0.15)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }}>
              POWERED BY
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500,
                fontSize: "0.95rem",
                color: "var(--cyan)",
              }}
            >
              Claude AI + GPT-4
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em" }}>
          SCROLL
        </span>
        <div
          className="bounce"
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, rgba(0,212,255,0.6), transparent)",
          }}
        />
      </div>
    </section>
  );
}
