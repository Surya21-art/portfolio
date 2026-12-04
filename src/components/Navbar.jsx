import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { personal, navLinks } from "../data/portfolio.js";
import BrandLogo from "./BrandLogo.jsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(`#${id}`);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11, 14, 20, 0.88)" : "rgba(11, 14, 20, 0.45)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
        transition: "background 0.3s ease",
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 1.75rem",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Brand Logo */}
        <button
          onClick={() => handleNav("#hero")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
            fontFamily: "var(--font-main)",
          }}
          aria-label="Go to top"
        >
          <BrandLogo size={40} />
          <span
            style={{
              color: "var(--white)",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {personal.nameShort}
          </span>
        </button>

        {/* Desktop nav */}
        <ul
          style={{
            display: "flex",
            gap: "1.65rem",
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-main)",
                    fontSize: "0.72rem",
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: isActive ? "var(--accent)" : "var(--muted)",
                    transition: "color 0.2s ease",
                    padding: "6px 0",
                    borderBottom: isActive
                      ? "2px solid var(--accent)"
                      : "2px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = "var(--white)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = "var(--muted)";
                  }}
                  aria-label={`Navigate to ${link.label}`}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Resume pill + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
          <a
            href={personal.resumePath}
            download
            className="btn-outline hidden-mobile"
            style={{
              padding: "0.52rem 1.2rem",
              fontSize: "0.7rem",
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
            }}
            aria-label="Download Resume"
          >
            <Download size={13} />
            RESUME
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--hairline)",
              borderRadius: "10px",
              padding: "0.45rem",
              cursor: "pointer",
              color: "var(--white)",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="show-mobile"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              background: "rgba(11, 14, 20, 0.98)",
              borderTop: "1px solid var(--hairline)",
              overflow: "hidden",
            }}
          >
            <ul
              style={{
                listStyle: "none",
                padding: "1.5rem 1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.15rem",
              }}
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "var(--font-main)",
                      fontSize: "0.82rem",
                      fontWeight: active === link.href ? 600 : 500,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: active === link.href ? "var(--accent)" : "var(--white)",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li style={{ paddingTop: "0.5rem" }}>
                <a
                  href={personal.resumePath}
                  download
                  className="btn-primary"
                  style={{ width: "100%", padding: "0.75rem 1.5rem", fontSize: "0.75rem" }}
                >
                  <Download size={14} />
                  DOWNLOAD RESUME
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 961px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </motion.header>
  );
}
