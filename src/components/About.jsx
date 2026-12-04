import { motion } from "framer-motion";
import { Download, User, Mail, Briefcase } from "lucide-react";
import { personal, stats } from "../data/portfolio.js";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section
      id="about"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="about-heading"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "4rem",
          alignItems: "center",
        }}
        className="about-grid"
      >
        {/* Left: bio + stats + resume */}
        <div>
          <motion.p
            className="section-eyebrow"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={0}
            style={{ marginBottom: "1rem" }}
          >
            ABOUT ME
          </motion.p>

          <motion.h2
            id="about-heading"
            className="heading-lg"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={1}
            style={{ marginBottom: "1.5rem" }}
          >
            Building Clean &amp; Scalable Solutions
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={2}
            style={{
              fontSize: "0.96rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "1rem",
              maxWidth: "560px",
            }}
          >
            {/* [[FILL — 2–4 sentences about you, your strongest language, and what you focus on]] */}
            I'm a Computer Science student passionate about building full-stack web applications
            that are clean, performant, and user-friendly. My primary language is Java, and I enjoy
            working across the stack — from designing RESTful APIs to crafting responsive frontends.
          </motion.p>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={3}
            style={{
              fontSize: "0.96rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "2rem",
              maxWidth: "560px",
            }}
          >
            I'm drawn to problems that sit at the intersection of engineering and design — where
            good architecture meets a great user experience. I consistently practice Data Structures
            &amp; Algorithms to sharpen my problem-solving skills.
          </motion.p>

          {/* Rounded Stat Cards */}
          {stats.length > 0 && (
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={4}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "1rem",
                marginBottom: "2rem",
                maxWidth: "460px",
              }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="surface-card"
                  style={{ padding: "1.1rem 1.25rem", borderRadius: "12px" }}
                >
                  <p
                    style={{
                      fontSize: "1.55rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.2,
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="section-label" style={{ marginTop: "0.35rem", fontSize: "0.68rem" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          <motion.a
            href={personal.resumePath}
            download
            className="btn-outline"
            aria-label="Download Resume"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={5}
            style={{ borderColor: "var(--border-accent)", color: "var(--white)" }}
          >
            <Download size={15} color="var(--accent)" /> DOWNLOAD RESUME
          </motion.a>
        </div>

        {/* Right: Portrait + Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="surface-card card-corner-glow"
          style={{ padding: "1.75rem" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              marginBottom: "1.5rem",
              paddingBottom: "1.5rem",
              borderBottom: "1px solid var(--hairline)",
            }}
          >
            <div
              style={{
                width: "84px",
                height: "84px",
                borderRadius: "16px",
                overflow: "hidden",
                border: "2px solid var(--border-accent)",
                background: "var(--bg-input)",
                flexShrink: 0,
              }}
            >
              <img
                src={personal.aboutImage}
                alt={personal.name}
                className="cinematic-img"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.style.display = "flex";
                  e.target.parentElement.style.alignItems = "center";
                  e.target.parentElement.style.justifyContent = "center";
                  e.target.parentElement.innerHTML = `<span style="color:#94a3b8;font-size:0.75rem;font-weight:700;">${personal.initials}</span>`;
                }}
              />
            </div>
            <div>
              <p style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--white)" }}>
                {personal.name}
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--accent)", marginTop: "0.25rem", fontWeight: 500 }}>
                {personal.role}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <User size={16} />
              </span>
              <div>
                <p style={{ fontSize: "0.68rem", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Name
                </p>
                <p style={{ fontSize: "0.88rem", color: "var(--white)", fontWeight: 500 }}>
                  {personal.name}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Briefcase size={16} />
              </span>
              <div>
                <p style={{ fontSize: "0.68rem", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Focus
                </p>
                <p style={{ fontSize: "0.88rem", color: "var(--white)", fontWeight: 500 }}>
                  {personal.role}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Mail size={16} />
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "0.68rem", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Email
                </p>
                <a
                  href={`mailto:${personal.email}`}
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--white)",
                    fontWeight: 500,
                    textDecoration: "none",
                    wordBreak: "break-all",
                  }}
                >
                  {personal.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
