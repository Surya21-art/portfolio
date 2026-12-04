import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { personal, socials, skills } from "../data/portfolio.js";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LeetCodeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function Hero() {
  // Pick up to 4 unique technologies from portfolio.js (one per top category)
  const badgeCandidates = [
    skills[0]?.items?.[0],
    skills[1]?.items?.[0],
    skills[2]?.items?.[0],
    skills[3]?.items?.[0],
  ].filter(Boolean);
  const uniqueBadges = [...new Set(badgeCandidates)].slice(0, 4);
  const badgeStyles = [
    { dot: "#2dd4bf", pos: { top: "14%", left: "-4%" } },
    { dot: "#38bdf8", pos: { top: "18%", right: "-4%" } },
    { dot: "#22c55e", pos: { bottom: "26%", left: "-6%" } },
    { dot: "#a78bfa", pos: { bottom: "18%", right: "-4%" } },
  ];
  const ringBadges = uniqueBadges.map((label, idx) => ({
    label,
    ...badgeStyles[idx],
  }));

  // Format name into first + rest so surname gets amber highlight like reference
  const nameParts = personal.name.trim().split(/\s+/);
  const firstName = nameParts[0] || personal.name;
  const lastName = nameParts.slice(1).join(" ");

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "88px",
        paddingBottom: "4rem",
        overflow: "hidden",
      }}
      aria-label="Hero"
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "12%",
          right: "8%",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(45, 212, 191, 0.14) 0%, transparent 65%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="hero-grid"
        style={{
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          padding: "0 1.75rem",
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: "4rem",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left — Text & CTAs */}
        <div>
          <motion.p
            className="section-eyebrow"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            style={{ marginBottom: "1.25rem" }}
          >
            HELLO, I'M
          </motion.p>

          <motion.h1
            className="heading-xl"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            style={{ marginBottom: "0.75rem" }}
          >
            {firstName}{" "}
            {lastName && (
              <span style={{ color: "var(--accent)", display: "inline-block" }}>
                {lastName}
              </span>
            )}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            style={{
              fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
              fontWeight: 600,
              color: "var(--white)",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              flexWrap: "wrap",
            }}
          >
            <span>{personal.role}</span>
            <span style={{ color: "var(--accent)" }}>|</span>
            <span style={{ color: "var(--muted)", fontWeight: 400, fontSize: "0.98rem" }}>
              {personal.headline}
            </span>
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--muted)",
              marginBottom: "2.25rem",
              maxWidth: "520px",
            }}
          >
            {personal.subheadline}
          </motion.p>

          {/* Pill CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "2.5rem",
            }}
          >
            <button
              className="btn-primary"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="View Projects"
            >
              VIEW PROJECTS <ArrowRight size={15} />
            </button>
            <a
              href={personal.resumePath}
              download
              className="btn-outline"
              aria-label="Download Resume"
            >
              <Download size={15} /> DOWNLOAD RESUME
            </a>
          </motion.div>

          {/* Circular Social Icons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            style={{ display: "flex", gap: "0.85rem", alignItems: "center" }}
          >
            {[
              { href: socials.github, Icon: GithubIcon, label: "GitHub" },
              { href: socials.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              { href: socials.leetcode, label: "LeetCode", isLC: true },
              { href: `mailto:${personal.email}`, Icon: Mail, label: "Email" },
            ].map(({ href, Icon, label, isLC }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid var(--hairline)",
                  color: "var(--muted)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--accent)";
                  e.currentTarget.style.borderColor = "var(--border-accent)";
                  e.currentTarget.style.background = "var(--accent-soft)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                  e.currentTarget.style.borderColor = "var(--hairline)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                }}
              >
                {isLC ? <LeetCodeIcon size={17} /> : <Icon size={17} />}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — Glowing Amber Ring + Portrait + Floating Tech Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          {/* Outer glowing amber ring */}
          <div
            style={{
              position: "relative",
              width: "min(390px, 82vw)",
              aspectRatio: "1 / 1",
              borderRadius: "50%",
              padding: "10px",
              background:
                "conic-gradient(from 180deg at 50% 50%, rgba(45, 212, 191, 0.85) 0deg, rgba(45, 212, 191, 0.12) 140deg, rgba(56, 189, 248, 0.65) 260deg, rgba(45, 212, 191, 0.85) 360deg)",
              boxShadow:
                "0 0 60px -10px rgba(45, 212, 191, 0.32), inset 0 0 40px rgba(45, 212, 191, 0.14)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                overflow: "hidden",
                background: "var(--bg-card)",
                position: "relative",
              }}
            >
              <img
                src={personal.heroImage}
                alt={`${personal.name} — ${personal.role}`}
                className="cinematic-img"
                loading="eager"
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
                  e.target.parentElement.innerHTML = `<span style="color:#94a3b8;font-size:0.75rem;letter-spacing:0.15em;text-transform:uppercase;">${personal.initials}</span>`;
                }}
              />
              {/* Bottom gradient fade */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, transparent 60%, rgba(11, 14, 20, 0.65) 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>

          {/* Floating tech pills around ring */}
          {ringBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 + i * 0.1 }}
              className="floating-tech-pill"
              style={{
                position: "absolute",
                ...badge.pos,
                background: "rgba(17, 22, 34, 0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "0.55rem 0.9rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: badge.dot,
                  boxShadow: `0 0 8px ${badge.dot}`,
                }}
              />
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--white)",
                  whiteSpace: "nowrap",
                }}
              >
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: left;
          }
        }
        @media (max-width: 480px) {
          .floating-tech-pill {
            padding: 0.4rem 0.65rem !important;
          }
          .floating-tech-pill span:last-child {
            font-size: 0.68rem !important;
          }
        }
      `}</style>
    </section>
  );
}
