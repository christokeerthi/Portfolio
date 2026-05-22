import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div className="project-card" key={i}>
              <div className="project-card-inner">
                <div className="project-top">
                  <div className="project-year">{proj.year}</div>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="project-link-icon" title="Visit live site">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
                <div className="project-highlights">
                  {proj.highlights.map((h) => (
                    <span className="highlight-chip" key={h}>{h}</span>
                  ))}
                </div>
                <div className="project-stack">
                  {proj.stack.map((s) => (
                    <span className="stack-tag" key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="project-card-glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
