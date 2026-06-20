
import { useState } from "react";
import { PROJECTS } from "../data/content";

const STATUS_MAP = {
  production: {
    color: "#22C55E",
    label: "PRODUCTION",
  },
  internal: {
    color: "#06B6D4",
    label: "INTERNAL",
  },
  archived: {
    color: "#475569",
    label: "ARCHIVED",
  },
};

function ProjectCard({ project }) {
  const [hover, setHover] = useState(false);
  const status = STATUS_MAP[project.status];

  return (
    <div
      className={`card${project.size === "large" ? " bento-lg" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: project.size === "large" ? "30px" : "24px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Glow on hover */}
      <div
        style={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 220,
          height: 220,
          background: `radial-gradient(circle, ${project.accent}14 0%, transparent 70%)`,
          borderRadius: "50%",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.4s",
          pointerEvents: "none",
        }}
      />

      {/* Top row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 14,
        }}
      >
        <div>
          <div
            className="mono"
            style={{
              fontSize: 10,
              color: "var(--muted)",
              marginBottom: 6,
              letterSpacing: "0.1em",
            }}
          >
            {project.id} / {project.subtitle}
          </div>

          <h3
            style={{
              fontSize: project.size === "large" ? 21 : 16,
              fontWeight: 700,
              color: "var(--text)",
            }}
          >
            {project.name}
          </h3>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 8,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "3px 8px",
              borderRadius: 4,
              border: `1px solid ${status.color}28`,
              background: `${status.color}0f`,
            }}
          >
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: status.color,
              }}
            />

            <span
              className="mono"
              style={{
                fontSize: 9,
                color: status.color,
                letterSpacing: "0.1em",
              }}
            >
              {status.label}
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              color: hover ? project.accent : "var(--border)",
              transition: "color 0.25s",
              lineHeight: 1,
            }}
          >
            ↗
          </span>
        </div>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: 13.5,
          color: "var(--text-dim)",
          lineHeight: 1.65,
          marginBottom: 14,
        }}
      >
        {project.desc}
      </p>

      {/* Impact (hover reveal) */}
      {hover && (
        <div
          style={{
            padding: "10px 13px",
            borderRadius: 6,
            marginBottom: 14,
            background: "rgba(6,182,212,0.05)",
            border: "1px solid rgba(6,182,212,0.18)",
            animation: "fade-in 0.2s ease",
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: 9,
              color: "var(--cyan)",
              marginBottom: 4,
              letterSpacing: "0.12em",
            }}
          >
            IMPACT
          </div>

          <p
            style={{
              fontSize: 12,
              color: "var(--text-dim)",
              lineHeight: 1.55,
            }}
          >
            {project.impact}
          </p>
        </div>
      )}

      {/* Stack */}
      <div
        style={{
          display: "flex",
          gap: 6,
          flexWrap: "wrap",
        }}
      >
        {project.stack.map((tech) => (
          <span key={tech} className="tag">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="dark-section"
      style={{ padding: "120px 48px" }}
    >
      <div className="container">
        <div style={{ marginBottom: 46 }}>
          <span className="section-label">// SHIPPED_ARTIFACTS.DB</span>

          <h2 className="section-title">Selected Projects</h2>

          <p className="section-sub">
            Systems designed for production. Every project here has faced real
            users, real load, and survived.
          </p>
        </div>

        <div className="bento-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
