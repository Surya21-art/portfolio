import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { certifications } from "../data/portfolio.js";

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  if (!certifications || certifications.length === 0) {
    return (
      <section
        id="certifications"
        className="section-divider"
        style={{
          position: "relative",
          padding: "6rem 1.75rem",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
        aria-labelledby="cert-heading"
      >
        <p className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>
          CERTIFICATIONS
        </p>
        <h2 id="cert-heading" className="heading-lg" style={{ marginBottom: "2rem" }}>
          Credentials &amp; Courses
        </h2>
        <div className="surface-card" style={{ padding: "2rem" }}>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            Certifications coming soon — add entries in src/data/portfolio.js
          </p>
        </div>
      </section>
    );
  }

  const SHOW_LIMIT = 6;
  const visible = showAll ? certifications : certifications.slice(0, SHOW_LIMIT);

  return (
    <section
      id="certifications"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="cert-heading"
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: "0.75rem" }}
        >
          CERTIFICATIONS
        </motion.p>

        <motion.h2
          id="cert-heading"
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Credentials &amp; Courses
        </motion.h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.25rem",
        }}
        className="certs-grid"
      >
        {visible.map((cert, idx) => (
          <motion.article
            key={`${cert.title}-${idx}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="surface-card card-corner-glow"
            style={{
              padding: "1.65rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {cert.category ? (
                <span
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    background: "var(--accent-soft)",
                    border: "1px solid var(--border-accent)",
                    padding: "0.22rem 0.6rem",
                    borderRadius: "9999px",
                  }}
                >
                  {cert.category}
                </span>
              ) : (
                <span />
              )}
              <Award size={18} color="var(--accent)" />
            </div>

            <h3 className="heading-sm" style={{ fontSize: "1rem", lineHeight: 1.4, marginTop: "0.25rem" }}>
              {cert.title}
            </h3>

            <p style={{ fontSize: "0.84rem", color: "var(--muted)", fontWeight: 500 }}>
              {cert.issuer}
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", fontSize: "0.78rem", color: "var(--subtle)" }}>
              {cert.date && <span>{cert.date}</span>}
              {cert.grade && <span style={{ color: "var(--accent)", fontWeight: 600 }}>Grade: {cert.grade}</span>}
            </div>

            {cert.certificateUrl && (
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} certificate`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                  textDecoration: "none",
                  marginTop: "auto",
                  paddingTop: "0.5rem",
                }}
              >
                View Credential <ExternalLink size={12} />
              </a>
            )}
          </motion.article>
        ))}
      </div>

      {certifications.length > SHOW_LIMIT && (
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-outline"
            aria-expanded={showAll}
            aria-label={showAll ? "Show fewer certifications" : "View all certifications"}
          >
            {showAll ? (
              <>
                <ChevronUp size={14} /> SHOW LESS
              </>
            ) : (
              <>
                <ChevronDown size={14} /> VIEW ALL CERTIFICATIONS ({certifications.length})
              </>
            )}
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .certs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .certs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
