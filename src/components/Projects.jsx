import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects, socials } from "../data/portfolio.js";

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="projects-heading"
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "1.5rem",
          marginBottom: "3.5rem",
        }}
      >
        <div>
          <motion.p
            className="section-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            style={{ marginBottom: "0.75rem" }}
          >
            FEATURED PROJECTS
          </motion.p>
          <motion.h2
            id="projects-heading"
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Selected Work
          </motion.h2>
        </div>

        <motion.a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: "0.72rem", padding: "0.65rem 1.35rem" }}
        >
          VIEW ALL ON GITHUB <ArrowUpRight size={14} />
        </motion.a>
      </div>

      {projects.length === 0 ? (
        <div className="surface-card" style={{ padding: "2.5rem", textAlign: "center" }}>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>
            Projects coming soon — add entries in src/data/portfolio.js
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
          className="projects-grid"
        >
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="surface-card"
              style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Preview Header */}
              <div
                style={{
                  height: "170px",
                  background: "var(--bg-input)",
                  borderBottom: "1px solid var(--hairline)",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="cinematic-img"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      backgroundImage:
                        "radial-gradient(circle at 75% 25%, rgba(45, 212, 191, 0.14), transparent 55%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "100% 100%, 24px 24px, 24px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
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
                      }}
                    >
                      <FolderGit2 size={24} strokeWidth={1.6} />
                    </div>
                  </div>
                )}

                <span
                  style={{
                    position: "absolute",
                    top: "0.85rem",
                    left: "0.95rem",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "var(--accent)",
                    background: "rgba(11, 14, 20, 0.8)",
                    border: "1px solid var(--border-accent)",
                    padding: "0.2rem 0.55rem",
                    borderRadius: "9999px",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  flex: 1,
                }}
              >
                <h3 className="heading-sm" style={{ fontSize: "1.12rem" }}>
                  {project.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.88rem",
                    lineHeight: 1.65,
                    color: "var(--muted)",
                    flex: 1,
                  }}
                >
                  {project.description}
                </p>

                {project.tags && project.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          padding: "0.24rem 0.6rem",
                          borderRadius: "6px",
                          background: "var(--bg-input)",
                          border: "1px solid var(--hairline)",
                          color: "var(--muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                    paddingTop: "0.85rem",
                    marginTop: "0.25rem",
                    borderTop: "1px solid var(--hairline)",
                  }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.76rem",
                        fontWeight: 600,
                        color: "var(--white)",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--white)")}
                    >
                      <GithubIcon size={14} /> Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.76rem",
                        fontWeight: 600,
                        color: "var(--accent)",
                        textDecoration: "none",
                        transition: "opacity 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  <ArrowUpRight
                    size={16}
                    color="var(--subtle)"
                    style={{ marginLeft: "auto" }}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
