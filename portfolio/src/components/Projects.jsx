import "../styles/Projects.css";
import { PROJECTS } from "../data/portfolioData";
import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper section-border-top" style={{ paddingTop: "1rem" }}>
      <FadeIn>
        <div className="section-label">Work</div>
        <h2 className="section-title">Projects</h2>
        <div className="section-divider" />
      </FadeIn>

      {PROJECTS.map((project, i) => (
        <FadeIn key={i} delay={i * 70}>
          <div
            className="project__card"
            style={{ border: `1px solid ${project.color}33` }}
          >
            <div className="project__icon-bg">{project.icon}</div>

            <span
              className="project__tag"
              style={{ background: project.color + "22", color: project.color }}
            >
              {project.tag}
            </span>

            <div className="project__header">
              <h3 className="project__title">{project.title}</h3>
              <span className="project__year">{project.year}</span>
            </div>

            <ul className="project__points">
              {project.points.map((point, j) => (
                <li key={j}>{point}</li>
              ))}
            </ul>
          </div>
        </FadeIn>
      ))}
    </section>
  );
}
