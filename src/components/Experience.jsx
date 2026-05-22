import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Work History</span>
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="timeline">
          {experience.map((job, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-marker">
                <div className="marker-dot" />
                <div className="marker-line" />
              </div>
              <div className="timeline-content">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{job.role}</h3>
                    <p className="exp-company">
                      {job.company}
                      <span className="exp-location"> · {job.location}</span>
                    </p>
                  </div>
                  <span className="exp-period">{job.period}</span>
                </div>
                <ul className="exp-highlights">
                  {job.highlights.map((h, j) => (
                    <li key={j}>
                      <span className="bullet">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
