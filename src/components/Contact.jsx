import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Mail, ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import { personal, socials, emailConfig } from "../data/portfolio.js";

function Field({ id, label, placeholder, type = "text", required, value, onChange, as = "input", rows = 4 }) {
  const [focused, setFocused] = useState(false);
  const Tag = as;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
      <label
        htmlFor={id}
        style={{
          fontSize: "0.74rem",
          fontWeight: 600,
          color: focused ? "var(--accent)" : "var(--muted)",
          transition: "color 0.2s",
        }}
      >
        {label}{required && " *"}
      </label>
      <Tag
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        rows={as === "textarea" ? rows : undefined}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          background: "var(--bg-input)",
          border: `1px solid ${focused ? "var(--accent)" : "var(--hairline)"}`,
          borderRadius: "10px",
          color: "var(--white)",
          fontFamily: "var(--font-main)",
          fontSize: "0.9rem",
          padding: "0.82rem 1rem",
          outline: "none",
          transition: "border-color 0.2s, box-shadow 0.2s",
          boxShadow: focused ? "0 0 0 3px rgba(45, 212, 191, 0.14)" : "none",
          resize: as === "textarea" ? "vertical" : undefined,
          minHeight: as === "textarea" ? "115px" : undefined,
        }}
        aria-required={required}
      />
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", _honey: "" });
  const [status, setStatus] = useState("idle");
  const [errorDetail, setErrorDetail] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form._honey) return;

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!emailConfig.serviceId || !emailConfig.templateId || !emailConfig.publicKey) {
      setErrorDetail("EmailJS not configured — add VITE_EMAILJS_* variables to .env.local (or Vercel env settings).");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorDetail("");
    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        formRef.current,
        { publicKey: emailConfig.publicKey }
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", _honey: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Status:", error?.status);
      console.error("Details:", error?.text);
      setErrorDetail(error?.text || error?.message || "Failed to send. Please try again or email directly.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="section-divider"
      style={{
        position: "relative",
        padding: "6rem 1.75rem",
        maxWidth: "1280px",
        margin: "0 auto",
      }}
      aria-labelledby="contact-heading"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: "3rem",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Left: Heading & Direct Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
        >
          <div>
            <p className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>
              GET IN TOUCH
            </p>
            <h2 id="contact-heading" className="heading-lg" style={{ marginBottom: "1rem" }}>
              Let's Build Something Together
            </h2>
            <p
              style={{
                fontSize: "0.94rem",
                lineHeight: 1.7,
                color: "var(--muted)",
                maxWidth: "420px",
              }}
            >
              Have a project in mind, an opportunity to share, or just want to connect?
              Send a message and I'll get back to you.
            </p>
          </div>

          <div className="surface-card card-corner-glow" style={{ padding: "1.6rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "var(--accent-soft)",
                  border: "1px solid var(--border-accent)",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Mail size={18} />
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "0.68rem", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Email
                </p>
                <a
                  href={`mailto:${personal.email}`}
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--white)",
                    fontWeight: 600,
                    textDecoration: "none",
                    wordBreak: "break-all",
                  }}
                >
                  {personal.email}
                </a>
              </div>
            </div>

            <div
              style={{
                paddingTop: "1rem",
                borderTop: "1px solid var(--hairline)",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.65rem",
              }}
            >
              {[
                { label: "GitHub", href: socials.github },
                { label: "LinkedIn", href: socials.linkedin },
                { label: "LeetCode", href: socials.leetcode },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    padding: "0.45rem 0.85rem",
                    borderRadius: "9999px",
                    background: "var(--bg-input)",
                    border: "1px solid var(--hairline)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--muted)",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--accent)";
                    e.currentTarget.style.borderColor = "var(--border-accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--muted)";
                    e.currentTarget.style.borderColor = "var(--hairline)";
                  }}
                >
                  {s.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="surface-card"
          style={{ padding: "2rem" }}
        >
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                padding: "3rem 1.5rem",
                textAlign: "center",
              }}
            >
              <CheckCircle size={40} color="var(--accent)" />
              <h3 className="heading-sm" style={{ fontSize: "1.2rem" }}>Message Sent</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Thank you for reaching out! I'll get back to you soon.
              </p>
              <button
                className="btn-outline"
                onClick={() => setStatus("idle")}
                style={{ marginTop: "0.5rem" }}
              >
                SEND ANOTHER MESSAGE
              </button>
            </motion.div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}
              aria-label="Contact form"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="_honey"
                value={form._honey}
                onChange={handleChange}
                style={{ display: "none" }}
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />

              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}
                className="form-row"
              >
                <div>
                  <Field
                    id="name"
                    label="Your Name"
                    placeholder="Surya Vijayakumar"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <p style={{ color: "#f87171", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <Field
                    id="email"
                    label="Your Email"
                    placeholder="you@example.com"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <p style={{ color: "#f87171", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Field
                  id="subject"
                  label="Subject"
                  placeholder="Project inquiry or collaboration"
                  required
                  value={form.subject}
                  onChange={handleChange}
                />
                {errors.subject && (
                  <p style={{ color: "#f87171", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <Field
                  id="message"
                  label="Message"
                  placeholder="Tell me about your project or message…"
                  required
                  as="textarea"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && (
                  <p style={{ color: "#f87171", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "error" && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    color: "#f87171",
                    fontSize: "0.8rem",
                    background: "rgba(239, 68, 68, 0.08)",
                    border: "1px solid rgba(239, 68, 68, 0.25)",
                    padding: "0.75rem 1rem",
                    borderRadius: "10px",
                  }}
                >
                  <AlertCircle size={15} />
                  <span>{errorDetail || "Failed to send. Please try again or email directly."}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={status === "sending"}
                aria-label="Send message"
                style={{
                  width: "100%",
                  padding: "0.95rem 1.5rem",
                  opacity: status === "sending" ? 0.7 : 1,
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                }}
              >
                {status === "sending" ? (
                  <>Sending…</>
                ) : (
                  <>
                    SEND MESSAGE <Send size={14} />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.25rem !important; }
        }
        @media (max-width: 560px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
