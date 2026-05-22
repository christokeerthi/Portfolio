import { profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-grid" />
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for Work
        </div>
        <h1 className="hero-name">
          {profile.name.split(" ").map((word, i) => (
            <span key={i} className={i === 1 ? "name-accent" : ""}>
              {word}{" "}
            </span>
          ))}
        </h1>
        <h2 className="hero-title">{profile.title}</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-meta">
          <span className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {profile.location}
          </span>
          <span className="meta-dot">·</span>
          <span className="meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            {profile.email}
          </span>
        </div>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-code-block">
        <div className="code-header">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
          <span className="code-filename">christo.js</span>
        </div>
        <pre className="code-body">
          <code>
{`const developer = {
  name: "Christo K",
  role: "Frontend Developer",
  stack: [
    "React.js",
    "Next.js",
    "Tailwind CSS",
  ],
  passion: "Clean, accessible UI",
  available: true,
};`}
          </code>
        </pre>
      </div>
    </section>
  );
}
