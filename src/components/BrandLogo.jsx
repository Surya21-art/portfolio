export default function BrandLogo({ size = 40 }) {
  return (
    <img
      src="/sv-logo.png?v=2"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: "contain",
        flexShrink: 0,
        display: "block",
        filter: "drop-shadow(0 0 10px rgba(45, 212, 191, 0.25))",
        transition: "transform 0.25s ease, filter 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.08)";
        e.currentTarget.style.filter = "drop-shadow(0 0 14px rgba(45, 212, 191, 0.5))";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.filter = "drop-shadow(0 0 10px rgba(45, 212, 191, 0.25))";
      }}
    />
  );
}
