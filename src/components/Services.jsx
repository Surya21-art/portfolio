import { motion } from "framer-motion";
import { Brain, Monitor, Server, Layers, Database, Shield, Cloud, Code2 } from "lucide-react";
import { services } from "../data/portfolio.js";

const iconMap = {
  Brain,
  Monitor,
  Server,
  Layers,
  Database,
  Shield,
  Cloud,
  Code2,
};

export default function Services() {
  return (
    <section
      id="services"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="services-heading"
    >
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <motion.p
          className="section-eyebrow"
          style={{ marginBottom: "0.75rem", justifyContent: "center" }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          WHAT I DO
        </motion.p>

        <motion.h2
          id="services-heading"
          className="heading-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          What I Build
        </motion.h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.25rem",
        }}
        className="services-grid"
      >
        {services.map((s, idx) => {
          const Icon = iconMap[s.icon] || Code2;
          return (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="surface-card card-corner-glow"
              style={{
                padding: "1.85rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--accent-soft)",
                    border: "1px solid var(--border-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "var(--subtle)",
                  }}
                >
                  {s.id}
                </span>
              </div>

              <h3 className="heading-sm" style={{ marginTop: "0.25rem" }}>
                {s.title}
              </h3>

              <p
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.65,
                  color: "var(--muted)",
                }}
              >
                {s.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
