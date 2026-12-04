import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ExternalLink, RefreshCw } from "lucide-react";
import { leetcode } from "../data/portfolio.js";
import { fetchLeetCodeStats } from "../services/leetcode.js";

const DifficultyBar = ({ label, solved, total, color }) => {
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--white)",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: "0.82rem",
            fontWeight: 600,
            color: "var(--white)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {solved ?? "—"} <span style={{ color: "var(--subtle)" }}>/ {total ?? "—"}</span>
          {total > 0 && (
            <span style={{ color: color, marginLeft: "0.55rem", fontSize: "0.75rem" }}>
              {pct}%
            </span>
          )}
        </span>
      </div>
      <div
        style={{
          height: "6px",
          background: "var(--bg-input)",
          border: "1px solid var(--hairline)",
          borderRadius: "9999px",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
          style={{ height: "100%", background: color, borderRadius: "9999px" }}
        />
      </div>
    </div>
  );
};

const RadialChart = ({ solved, total }) => {
  const r = 56;
  const circ = 2 * Math.PI * r;
  const pct = total > 0 ? solved / total : 0;
  const dash = pct * circ;

  return (
    <svg width="152" height="152" viewBox="0 0 152 152" aria-label={`${solved} of ${total} problems solved`}>
      <circle cx="76" cy="76" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
      <motion.circle
        cx="76"
        cy="76"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        whileInView={{ strokeDashoffset: circ - dash }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.25 }}
        transform="rotate(-90 76 76)"
      />
      <text x="76" y="72" textAnchor="middle" fill="var(--white)" fontSize="26" fontWeight="700" fontFamily="var(--font-main)">
        {solved ?? "—"}
      </text>
      <text x="76" y="92" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700" letterSpacing="1.8" fontFamily="var(--font-main)">
        SOLVED
      </text>
    </svg>
  );
};

export default function LeetCodeStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchLeetCodeStats()
      .then(setStats)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let active = true;
    fetchLeetCodeStats()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="leetcode"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="leetcode-heading"
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "2.5rem",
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
            PROBLEM SOLVING
          </motion.p>
          <motion.h2
            id="leetcode-heading"
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Problem Solving
          </motion.h2>
          <p style={{ fontSize: "0.92rem", color: "var(--muted)", marginTop: "0.6rem" }}>
            Consistently practicing Data Structures and Algorithms through problem solving.
          </p>
        </div>

        {/* LIVE pill badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.42rem 0.9rem",
            borderRadius: "9999px",
            background: "var(--bg-card)",
            border: "1px solid var(--hairline)",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: loading ? "var(--muted)" : error ? "#ef4444" : "#22c55e",
              display: "inline-block",
              animation: "pulse 1.5s infinite",
            }}
          />
          <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", color: "var(--white)" }}>
            LEETCODE LIVE STATUS
          </span>
        </div>
      </div>

      <div className="surface-card card-corner-glow" style={{ padding: "2.25rem" }}>
        {loading && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              color: "var(--muted)",
              fontSize: "0.85rem",
              padding: "2rem 0",
            }}
          >
            <RefreshCw size={16} color="var(--accent)" style={{ animation: "spin 1s linear infinite" }} />
            Loading live LeetCode stats…
          </div>
        )}

        {error && !loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", padding: "1rem 0" }}>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Stats unavailable — {error}
            </p>
            <button
              onClick={load}
              className="btn-outline"
              style={{ width: "fit-content", fontSize: "0.72rem", padding: "0.6rem 1.25rem" }}
              aria-label="Retry loading LeetCode stats"
            >
              <RefreshCw size={13} /> RETRY
            </button>
          </div>
        )}

        {stats && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: "flex",
              gap: "3.5rem",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            {/* Radial chart */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
              <RadialChart solved={stats.totalSolved} total={stats.totalQuestions} />
              <p className="section-label" style={{ fontSize: "0.7rem" }}>
                TOTAL SOLVED
                {stats.totalQuestions && (
                  <span style={{ color: "var(--subtle)", marginLeft: "0.4rem" }}>
                    / {stats.totalQuestions}
                  </span>
                )}
              </p>
            </div>

            {/* Bars */}
            <div style={{ flex: 1, minWidth: "250px", display: "flex", flexDirection: "column", gap: "1.65rem" }}>
              <DifficultyBar
                label="Easy"
                solved={stats.easySolved}
                total={stats.totalEasy}
                color="#22c55e"
              />
              <DifficultyBar
                label="Medium"
                solved={stats.mediumSolved}
                total={stats.totalMedium}
                color="#f59e0b"
              />
              <DifficultyBar
                label="Hard"
                solved={stats.hardSolved}
                total={stats.totalHard}
                color="#ef4444"
              />
            </div>
          </motion.div>
        )}

        <motion.a
          href={leetcode.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          style={{
            marginTop: "2.25rem",
            width: "100%",
            padding: "0.95rem 1.5rem",
          }}
          aria-label="View LeetCode profile"
        >
          LEETCODE PROFILE <ExternalLink size={14} />
        </motion.a>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
