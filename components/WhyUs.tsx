const reasons = [
  {
    number: "01",
    title: "We Create Products For Every Major Industry",
    desc: "At BlueStack, we handle everything — web design and development, AI integration, branding and digital marketing. We begin by understanding your business, your goals, and what success actually looks like for you.",
  },
  {
    number: "02",
    title: "Strategy Grounded in Research, Not Assumptions",
    desc: "From there, we build a clear, tailored digital strategy grounded in real data and real opportunity. Once the direction is set, we move into execution — designing and implementing the right mix of technologies to bring qualified users to your product.",
  },
  {
    number: "03",
    title: "Full Ownership From Concept to Launch",
    desc: "We don't hand off half-finished work. Our team owns every phase — architecture, design, development, testing and deployment — so you get a cohesive product that performs from day one.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" style={{ padding: "6rem 1.5rem" }} className="section-bg-light">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
          className="why-grid"
        >
          {/* Left column */}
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
              WHY BLUESTACK?
            </p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                marginBottom: "2rem",
              }}
            >
              We Create Digital Products
              <br />
              <span className="glow-cyan">That Actually Perform</span>
            </h2>

            {/* Checklist */}
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem" }}>
              {[
                "AI Integration To Automate Your Workflows",
                "Cloud Architecture To Scale Without Limits",
                "Custom Web Apps To Drive Conversions",
                "Digital Strategy To Generate Measurable Growth",
              ].map((item) => (
                <li
                  key={item}
                  className="check-item"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    padding: "0.75rem 0",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="btn-primary"
              style={{ borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              GET STARTED ›
            </a>
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {reasons.map((r) => (
              <div
                key={r.number}
                className="card"
                style={{ padding: "1.75rem", borderRadius: 8 }}
              >
                <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: "2rem",
                      color: "rgba(0,212,255,0.15)",
                      lineHeight: 1,
                      flexShrink: 0,
                    }}
                  >
                    {r.number}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        fontSize: "1rem",
                        marginBottom: "0.5rem",
                        color: "white",
                      }}
                    >
                      {r.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "rgba(255,255,255,0.55)",
                        lineHeight: 1.7,
                      }}
                    >
                      {r.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
