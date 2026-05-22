import { education, achievements } from "../data/portfolio";

export default function EducationAchievements() {
  return (
    <section className="section edu-section" id="education">
      <div className="container">
        <div className="edu-grid">
          {/* Education */}
          <div>
            <div className="section-header">
              <span className="section-tag">Academic</span>
              <h2 className="section-title">Education</h2>
            </div>
            <div className="edu-list">
              {education.map((e, i) => (
                <div className="edu-card" key={i}>
                  <div className="edu-icon">🎓</div>
                  <div className="edu-info">
                    <h3 className="edu-degree">{e.degree}</h3>
                    <p className="edu-institution">{e.institution}</p>
                    <div className="edu-meta">
                      <span>{e.location}</span>
                      <span className="meta-dot">·</span>
                      <span>{e.period}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="section-header">
              <span className="section-tag">Highlights</span>
              <h2 className="section-title">Achievements</h2>
            </div>
            <div className="achievements-list">
              {achievements.map((a, i) => (
                <div className="achievement-card" key={i}>
                  <span className="achievement-icon">{a.icon}</span>
                  <div>
                    <h4 className="achievement-title">{a.title}</h4>
                    <p className="achievement-desc">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
