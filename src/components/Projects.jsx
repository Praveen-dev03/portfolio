import { projects } from "../data/resume.js";
import Reveal from "./Reveal.jsx";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal as="h2" className="section-title">
        <span className="section-index">02.</span> Projects
      </Reveal>
      <Reveal as="p" className="section-sub" delay={60}>
        A few key projects that represent what I like building.
      </Reveal>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <Reveal as="article" className="card project-card" delay={i * 80} key={project.title}>
            <div className="project-badge">{project.badge}</div>
            <h3>{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <ul className="exp-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="chips">
              {project.tags.map((tag) => (
                <span className="chip" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.link} target="_blank" rel="noopener noreferrer">View GitHub ↗</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
