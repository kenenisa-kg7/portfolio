"use client";

import { motion } from "framer-motion";

// Leave github, live or video empty to hide that button
const projects = [
  {
    title: "Streamify",
    type: "Personal project",
    description: "A full-stack movie discovery app with profiles, watchlists, trailers, personalized recommendations and an AI movie chatbot.",
    tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Gemini API"],
    github: "https://github.com/kenenisa-kg7/streamify",
    live: "https://streamify-five-sand.vercel.app",
    video: "",
    color: "#60a5fa",
  },
  {
    title: "Fleet Management System",
    type: "Solo internship project",
    description: "A dashboard for managing vehicles, drivers and trip approvals, with role-based access, double-booking checks, a live vehicle map, notifications and audit history.",
    tech: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Zod", "Leaflet"],
    github: "",
    live: "",
    video: "",
    color: "#a78bfa",
  },
  {
    title: "AbolChat",
    type: "Team project · Frontend developer",
    description: "A campus-only social platform for university students, with profiles, posts, likes, comments and groups. I worked on the frontend as part of a team.",
    tech: ["React"],
    github: "",
    live: "",
    video: "https://youtu.be/42hoA6NxhOo",
    color: "#34d399",
  },
];

const linkStyle = {
  display: "flex", alignItems: "center", gap: "6px",
  textDecoration: "none", fontSize: "14px", fontWeight: 500,
};

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "96px 0", width: "100%" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 40px" }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <p style={{
            color: "#60a5fa", fontSize: "12px", fontWeight: 500,
            letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px"
          }}>
            What I have built
          </p>
          <h2 style={{ color: "#ffffff", fontSize: "36px", fontWeight: 700 }}>
            Projects
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{
                padding: "32px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderLeft: `3px solid ${project.color}`,
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}
            >
              <div>
                <h3 style={{ color: "#ffffff", fontSize: "22px", fontWeight: 600 }}>
                  {project.title}
                </h3>
                <p style={{ color: project.color, fontSize: "13px" }}>{project.type}</p>
              </div>

              <p style={{ color: "#9ca3af", fontSize: "15px", lineHeight: "1.7" }}>
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {project.tech.map((tech) => (
                  <span key={tech} style={{
                    padding: "4px 10px", fontSize: "12px", fontWeight: 500,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "999px", color: "#d1d5db"
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ ...linkStyle, color: "#9ca3af" }}>
                    GitHub ↗
                  </a>
                )}
                {project.video && (
                  <a href={project.video} target="_blank" rel="noreferrer" style={{ ...linkStyle, color: "#60a5fa" }}>
                    Watch Demo ↗
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" style={{ ...linkStyle, color: "#60a5fa" }}>
                    Live Demo ↗
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}