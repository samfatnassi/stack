const services = [
  {
    icon: "🤖",
    title: "AI Integration",
    tagline: "To Automate & Scale",
    desc: "We embed Claude, GPT-4, and custom LLMs directly into your products — chatbots, document processing, code generation, RAG pipelines and more.",
    link: "#",
  },
  {
    icon: "☁️",
    title: "Cloud Architecture",
    tagline: "To Power Growth",
    desc: "AWS, GCP, Vercel edge deployments. We design scalable, cost-efficient infrastructure that handles millions of requests without breaking a sweat.",
    link: "#",
  },
  {
    icon: "⚡",
    title: "Custom Web Apps",
    tagline: "To Drive Conversions",
    desc: "Next.js, React, TypeScript. Every layout and interaction is grounded in UX research and behavioral data so your app drives measurable business results.",
    link: "#",
  },
  {
    icon: "📊",
    title: "Digital Strategy",
    tagline: "To Generate Revenue",
    desc: "From SEO and content to paid campaigns and analytics pipelines — we build data-driven growth engines tailored to your market and your goals.",
    link: "#",
  },
  {
    icon: "🎨",
    title: "Product Design",
    tagline: "To Drive Engagement",
    desc: "Research-backed UX, pixel-perfect UI systems, and interactive prototypes. We create brand identities and design systems that scale.",
    link: "#",
  },
  {
    icon: "🔒",
    title: "Security & DevOps",
    tagline: "To Ensure Reliability",
    desc: "CI/CD pipelines, penetration testing, zero-downtime deployments, GDPR compliance and SOC 2 readiness. We keep your stack secure and always on.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "6rem 1.5rem" }} className="section-bg-mid">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3.5rem" }}>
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
            WHAT WE DO
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "1.25rem",
            }}
          >
            Full-Stack Agency<br />
            <span className="glow-cyan">Delivering Custom Solutions</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              maxWidth: 540,
              lineHeight: 1.7,
              fontSize: "1rem",
            }}
          >
            Our award-winning team handles the full process — strategy, UX,
            design, development, AI integration and ongoing optimisation.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {services.map((s) => (
            <div
              key={s.title}
              className="card"
              style={{ padding: "2rem", borderRadius: 8, cursor: "pointer" }}
            >
              <div className="icon-circle" style={{ marginBottom: "1.25rem" }}>
                <span style={{ fontSize: "1.5rem" }}>{s.icon}</span>
              </div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  marginBottom: "0.4rem",
                }}
              >
                {s.title}{" "}
                <span style={{ color: "var(--cyan)", fontWeight: 600 }}>
                  {s.tagline}
                </span>
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                {s.desc}
              </p>
              <a
                href={s.link}
                style={{
                  color: "var(--cyan)",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  letterSpacing: "0.08em",
                  textDecoration: "none",
                }}
              >
                EXPLORE SERVICE ›
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
