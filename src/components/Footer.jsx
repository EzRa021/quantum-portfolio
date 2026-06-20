export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "22px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <span
        className="mono"
        style={{
          fontSize: 10,
          color: "var(--muted)",
        }}
      >
        © 2025 Badejo Ezra Olamide — Built with React + Vite
      </span>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 10,
            color: "var(--muted)",
          }}
        >
          build:a3f9c2d
        </span>

        <span
          className="mono"
          style={{
            fontSize: 10,
            color: "var(--muted)",
          }}
        >
          uptime:99.9%
        </span>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <div
            className="status-dot"
            style={{
              width: 5,
              height: 5,
            }}
          />

          <span
            className="mono"
            style={{
              fontSize: 10,
              color: "var(--green)",
            }}
          >
            ALL SYSTEMS OPERATIONAL
          </span>
        </div>
      </div>
    </footer>
  );
}
