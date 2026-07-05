import { education } from "../data/resume.js";
import Reveal from "./Reveal.jsx";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal as="h2" className="section-title">
        <span className="section-index">04.</span> Education
      </Reveal>
      <Reveal as="p" className="section-sub" delay={60}>
        Where the fundamentals came from.
      </Reveal>

      <div className="edu-grid">
        {education.map((edu, i) => (
          <Reveal as="div" className="card edu-card" delay={i * 70} key={edu.title}>
            <span className="edu-date">{edu.date}</span>
            <h3>{edu.title}</h3>
            <p>{edu.school}</p>
            <span className="edu-score">{edu.score}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
