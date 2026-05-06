const clients = [
  "Anthropic", "OpenAI", "Vercel", "Stripe", "Notion",
  "Linear", "Figma", "AWS", "GitHub", "Supabase",
  "Anthropic", "OpenAI", "Vercel", "Stripe", "Notion",
  "Linear", "Figma", "AWS", "GitHub", "Supabase",
];

export default function ClientTicker() {
  return (
    <section
      style={{
        background: "rgba(255,255,255,0.02)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "1.25rem 0",
        overflow: "hidden",
      }}
    >
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {clients.map((c, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.35)",
                margin: "0 2.5rem",
                textTransform: "uppercase",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
