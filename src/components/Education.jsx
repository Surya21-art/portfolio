import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio.js";

export default function Education() {
  return (
    <section
      id="education"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="education-heading"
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
          EDUCATION
        </motion.p>

        <motion.h2
          id="education-heading"
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Academic Background
        </motion.h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="surface-card card-corner-glow edu-card"
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "2.5rem",
              padding: "2rem",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: "1.15rem", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "12px",
                  background: "var(--accent-soft)",
                  border: "1px solid var(--border-accent)",
                  color: "var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={22} strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="heading-sm" style={{ fontSize: "1.12rem", marginBottom: "0.35rem" }}>
                  {edu.degree}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--accent)", fontWeight: 600, marginBottom: "0.25rem" }}>
                  {edu.department}
                </p>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {edu.location}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <p style={{ fontSize: "0.98rem", fontWeight: 600, color: "var(--white)" }}>
                {edu.institution}
              </p>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                {edu.duration && (
                  <div
                    style={{
                      padding: "0.55rem 0.9rem",
                      borderRadius: "10px",
                      background: "var(--bg-input)",
                      border: "1px solid var(--hairline)",
                    }}
                  >
                    <p style={{ fontSize: "0.64rem", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      Duration
                    </p>
                    <p style={{ fontSize: "0.85rem", color: "var(--white)", fontWeight: 600, marginTop: "0.15rem" }}>
                      {edu.duration}
                    </p>
                  </div>
                )}
                {edu.cgpa && (
                  <div
                    style={{
                      padding: "0.55rem 0.9rem",
                      borderRadius: "10px",
                      background: "var(--accent-soft)",
                      border: "1px solid var(--border-accent)",
                    }}
                  >
                    <p style={{ fontSize: "0.64rem", color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>
                      CGPA
                    </p>
                    <p style={{ fontSize: "0.85rem", color: "var(--white)", fontWeight: 700, marginTop: "0.15rem" }}>
                      {edu.cgpa}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .edu-card { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
