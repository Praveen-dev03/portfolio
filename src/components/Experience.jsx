import { experience } from "../data/resume.js";
import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal as="h2" className="section-title">
        <span className="section-index">01.</span> Experience
      </Reveal>
      <Reveal as="p" className="section-sub" delay={60}>
        A quick look at where I've been learning, building, and shipping.
      </Reveal>

      <div className="timeline">
        {experience.map((job, i) => (
          <Reveal as="article" className="timeline-item" delay={i * 80} key={job.role}>
            <div className="timeline-dot"></div>
            <div className="card exp-card">
              <div className="exp-head">
                <h3>{job.role}</h3>
                <span className="exp-date">{job.date}</span>
              </div>
              <p className="exp-company">{job.company}</p>
              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="chips">
                {job.tags.map((tag) => (
                  <span className="chip" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
