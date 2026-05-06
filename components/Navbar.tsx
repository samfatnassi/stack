"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Why Us", href: "#why" },
  { label: "Case Studies", href: "#cases" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "nav-blur" : ""
        }`}
        style={{ padding: "1rem 1.5rem" }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a href="#" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "1.5rem",
                color: "white",
                letterSpacing: "-0.02em",
              }}
            >
              BLUE
              <span style={{ color: "var(--cyan)" }}>STACK</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul
            className="hidden md:flex"
            style={{ gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}
          >
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    textDecoration: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.9rem",
                    letterSpacing: "0.02em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--cyan)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color =
                      "rgba(255,255,255,0.75)")
                  }
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <a
            href="#contact"
            className="btn-primary hidden md:inline-flex items-center gap-2"
            style={{ borderRadius: 4, fontSize: "0.85rem", padding: "0.65rem 1.5rem" }}
          >
            GET A QUOTE <span>›</span>
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 24,
                  height: 2,
                  background: "white",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="mobile-menu md:hidden fixed inset-0 z-40 flex flex-col"
          style={{ padding: "6rem 2rem 2rem" }}
        >
          <button
            onClick={() => setOpen(false)}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.5rem",
              background: "none",
              border: "none",
              color: "white",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {navLinks.map((l) => (
              <li key={l.label} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "1.25rem 0" }}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    color: "white",
                    textDecoration: "none",
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn-primary"
            onClick={() => setOpen(false)}
            style={{ marginTop: "2rem", borderRadius: 4, textAlign: "center", textDecoration: "none" }}
          >
            GET A QUOTE ›
          </a>
        </div>
      )}
    </>
  );
}
