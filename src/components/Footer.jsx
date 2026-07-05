import { profile } from "../data/resume.js";

export default function Footer() {
  return (
    <footer>
      <p className="footer-quote">
        When I'm not shipping features, I'm probably thinking about systems — much like this one.
      </p>
      <div className="footer-social">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <span>·</span>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span>·</span>
        <a href={`mailto:${profile.email}`}>Email</a>
      </div>
      <p className="footer-meta">praveen m · portfolio / 2026 · bangalore, india</p>
    </footer>
  );
}
