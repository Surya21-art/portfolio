import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { skills } from "../data/portfolio.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="skills-heading"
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
          MY EXPERTISE
        </motion.p>

        <motion.h2
          id="skills-heading"
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Skills &amp; Technologies
        </motion.h2>
      </div>

      <div
        className="skills-categories-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1.25rem",
        }}
      >
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: gi * 0.05 }}
            className="surface-card"
            style={{
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              gridColumn: group.highlight ? "1 / -1" : undefined,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <p
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                }}
              >
                {group.category}
              </p>
              <span style={{ fontSize: "0.7rem", color: "var(--subtle)" }}>
                {group.items.length} tools
              </span>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.65rem",
              }}
            >
              {group.items.map((skill) => {
                const isHighlight = group.highlight && skill === group.highlight;
                return (
                  <motion.span
                    key={skill}
                    variants={item}
                    whileHover={{ y: -2 }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      padding: isHighlight ? "0.65rem 1.2rem" : "0.58rem 1rem",
                      borderRadius: "10px",
                      border: isHighlight
                        ? "1px solid var(--accent)"
                        : "1px solid var(--hairline)",
                      background: isHighlight
                        ? "linear-gradient(135deg, rgba(45, 212, 191, 0.2) 0%, rgba(45, 212, 191, 0.07) 100%)"
                        : "var(--bg-input)",
                      color: isHighlight ? "var(--white)" : "var(--muted)",
                      fontSize: "0.82rem",
                      fontWeight: isHighlight ? 700 : 500,
                      boxShadow: isHighlight
                        ? "0 0 20px -6px rgba(45, 212, 191, 0.42)"
                        : "none",
                      transition: "border-color 0.2s, color 0.2s, background 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      if (!isHighlight) {
                        e.currentTarget.style.borderColor = "var(--border-accent)";
                        e.currentTarget.style.color = "var(--white)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isHighlight) {
                        e.currentTarget.style.borderColor = "var(--hairline)";
                        e.currentTarget.style.color = "var(--muted)";
                      }
                    }}
                  >
                    {isHighlight && <Star size={13} fill="var(--accent)" color="var(--accent)" />}
                    {skill}
                    {isHighlight && (
                      <span
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "var(--accent)",
                          background: "rgba(45, 212, 191, 0.14)",
                          padding: "0.15rem 0.45rem",
                          borderRadius: "6px",
                          marginLeft: "0.2rem",
                        }}
                      >
                        Primary
                      </span>
                    )}
                  </motion.span>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-categories-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
