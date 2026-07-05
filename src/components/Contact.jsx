import { profile } from "../data/resume.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <Reveal as="h2" className="section-title">
        <span className="section-index">05.</span> Get In Touch
      </Reveal>
      <Reveal as="p" className="section-sub" delay={60}>
        I'm open to opportunities in AI engineering and full-stack development. My inbox is always open — say hello!
      </Reveal>
      <Reveal as="div" className="contact-actions" delay={120}>
        <a href={`mailto:${profile.email}`} className="btn btn-primary">{profile.email}</a>
        <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="btn btn-ghost">{profile.phone}</a>
      </Reveal>
    </section>
  );
}
