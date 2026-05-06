const industries = [
  "Automotive & Transport",
  "Enterprise SaaS",
  "Construction Tech",
  "Consumer Goods",
  "eCommerce",
  "EdTech & University",
  "Energy & CleanTech",
  "Finance & Banking",
  "Healthcare & MedTech",
  "Legal & Compliance",
  "Manufacturing",
  "Restaurant & Hospitality",
];

export default function Industries() {
  return (
    <section
      style={{
        padding: "5rem 1.5rem",
        background: "linear-gradient(180deg, #0a1230 0%, #080e2a 100%)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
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
              CLIENTS ACROSS INDUSTRIES
            </p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Full-Service Digital Agency
              <br />
              <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400, fontSize: "0.7em" }}>
                From startups to Fortune 500 companies
              </span>
            </h2>
          </div>
          <a
            href="#contact"
            className="btn-primary"
            style={{ borderRadius: 4, textDecoration: "none", alignSelf: "flex-end" }}
          >
            EXPLORE ALL SERVICES ›
          </a>
        </div>

        {/* Industry grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {industries.map((ind) => (
            <a
              key={ind}
              href="#"
              style={{
                display: "block",
                padding: "1.1rem 1.25rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 6,
                color: "rgba(255,255,255,0.7)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(0,212,255,0.06)";
                el.style.borderColor = "rgba(0,212,255,0.3)";
                el.style.color = "var(--cyan)";
                el.style.transform = "translateX(4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(255,255,255,0.03)";
                el.style.borderColor = "rgba(255,255,255,0.07)";
                el.style.color = "rgba(255,255,255,0.7)";
                el.style.transform = "translateX(0)";
              }}
            >
              {ind} Web Design →
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
