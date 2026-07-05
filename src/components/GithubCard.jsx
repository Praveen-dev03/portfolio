import { profile } from "../data/resume.js";
import { useGithubStats } from "../hooks/useGithubStats.js";

export default function GithubCard() {
  const { status, data } = useGithubStats(profile.githubUser);

  return (
    <div className="card skill-card github-card">
      <h3><span className="skill-ico">⎇</span> GitHub Snapshot</h3>
      <div className="gh-body">
        {status === "loading" && <p className="gh-loading">Loading GitHub profile…</p>}

        {status === "error" && (
          <p className="gh-error">
            Unable to load GitHub profile right now —{" "}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
              visit @{profile.githubUser} directly ↗
            </a>
          </p>
        )}

        {status === "success" && data && (
          <>
            <div className="gh-profile">
              <img src={data.avatar_url} alt={`${data.login} avatar`} loading="lazy" />
              <div>
                <div className="gh-name">{data.name || data.login}</div>
                <div className="gh-since">On GitHub since {new Date(data.created_at).getFullYear()}</div>
              </div>
            </div>
            <div className="gh-stats">
              <div><strong>{data.public_repos}</strong><span>Repos</span></div>
              <div><strong>{data.followers}</strong><span>Followers</span></div>
              <div><strong>{data.following}</strong><span>Following</span></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
