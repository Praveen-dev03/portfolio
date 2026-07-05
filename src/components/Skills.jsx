import { skills } from "../data/resume.js";
import Reveal from "./Reveal.jsx";
import GithubCard from "./GithubCard.jsx";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal as="h2" className="section-title">
        <span className="section-index">03.</span> Skills
      </Reveal>
      <Reveal as="p" className="section-sub" delay={60}>
        Tech I enjoy working with — the tools I reach for when building AI platforms, real-time dashboards, and
        data-heavy workflows.
      </Reveal>

      <div className="skills-grid">
        {skills.map((group, i) => (
          <Reveal as="div" className="card skill-card" delay={i * 70} key={group.title}>
            <h3><span className="skill-ico">{group.icon}</span> {group.title}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <small>{item.note}</small>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal as="div" delay={skills.length * 70}>
          <GithubCard />
        </Reveal>
      </div>
    </section>
  );
}
