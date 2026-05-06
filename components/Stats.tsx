const stats = [
  { value: "150+", label: "Products Shipped", sub: "Since 2019" },
  { value: "98%", label: "Client Retention", sub: "We build long-term partnerships" },
  { value: "4.9★", label: "Average Rating", sub: "Across 34 reviews" },
  { value: "3×", label: "Average ROI", sub: "Delivered within 6 months" },
];

export default function Stats() {
  return (
    <section
      style={{
        padding: "5rem 1.5rem",
        background: "linear-gradient(135deg, rgba(55,48,163,0.25), rgba(30,58,138,0.2))",
        borderTop: "1px solid rgba(99,102,241,0.2)",
        borderBottom: "1px solid rgba(99,102,241,0.2)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2.5rem",
          textAlign: "center",
        }}
      >
        {stats.map((s) => (
          <div key={s.label}>
            <div
              className="stat-number"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1, marginBottom: "0.5rem" }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "white",
                marginBottom: "0.25rem",
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)" }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
