import { profile } from "../data/resume.js";
import { useTypewriter } from "../hooks/useTypewriter.js";
import Reveal from "./Reveal.jsx";
import TerminalCard from "./TerminalCard.jsx";

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-left">
          <Reveal as="div" className="hero-photo-wrap">
            <div className="hero-photo-ring">
              <img className="hero-photo" src={profile.photo} alt={profile.name} width="132" height="132" />
            </div>
            <span className="hero-status">
              <span className="hero-status-dot"></span>Open to opportunities
            </span>
          </Reveal>
          <Reveal as="div" className="hero-type" delay={30}>
            <span className="type-prefix">I'M </span>
            <span id="typewriter">{typed}</span>
            <span className="type-caret">|</span>
          </Reveal>
          <Reveal as="h1" className="hero-name" delay={60}>{profile.name}</Reveal>
          <Reveal as="p" className="hero-sub" delay={120}>
            AI-first Backend and Full Stack Developer with ~3 years of experience. I build Python and FastAPI systems
            end to end, from <strong>RAG and LLM features</strong> with guardrails and evaluation to{" "}
            <strong>async workers</strong> (Celery, Redis) and <strong>secure role-based APIs</strong> on PostgreSQL,
            with React and TypeScript on the front end.
          </Reveal>
          <Reveal as="div" className="hero-cta" delay={180}>
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#experience" className="btn btn-ghost">View Experience</a>
          </Reveal>
          <Reveal as="div" className="hero-social" delay={240}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
              </svg>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} aria-label="Phone" title={profile.phone}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </Reveal>
        </div>

        <Reveal as="div" className="hero-right" delay={200}>
          <TerminalCard />
        </Reveal>
      </div>

      <a href="#experience" className="hero-scroll" aria-label="Scroll down">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
