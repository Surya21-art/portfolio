import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  if (!experience || experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="experience-heading"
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
          EXPERIENCE
        </motion.p>

        <motion.h2
          id="experience-heading"
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Internships &amp; Work
        </motion.h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {experience.map((exp, idx) => (
          <motion.div
            key={exp.id || idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="surface-card exp-row"
            style={{
              padding: "1.85rem",
              display: "grid",
              gridTemplateColumns: "64px 1fr",
              gap: "1.5rem",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "var(--accent-soft)",
                border: "1px solid var(--border-accent)",
                color: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "0.9rem",
              }}
            >
              {exp.id || <Briefcase size={20} />}
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div>
                  <h3 className="heading-sm" style={{ fontSize: "1.1rem" }}>
                    {exp.role}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--accent)",
                      fontWeight: 600,
                      marginTop: "0.2rem",
                    }}
                  >
                    {exp.company}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      padding: "0.28rem 0.7rem",
                      borderRadius: "9999px",
                      background: "var(--bg-input)",
                      border: "1px solid var(--hairline)",
                      color: "var(--muted)",
                    }}
                  >
                    {exp.duration}
                  </span>
                  {exp.mode && (
                    <span
                      style={{
                        fontSize: "0.72rem",
                        padding: "0.28rem 0.7rem",
                        borderRadius: "9999px",
                        background: "var(--accent-soft)",
                        border: "1px solid var(--border-accent)",
                        color: "var(--accent)",
                      }}
                    >
                      {exp.mode}
                    </span>
                  )}
                </div>
              </div>
              <p
                style={{
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  color: "var(--muted)",
                  maxWidth: "720px",
                }}
              >
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .exp-row { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </section>
  );
}
