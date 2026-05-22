import { skills } from "../data/portfolio";

const categories = [
  { label: "Languages", key: "languages", icon: "{ }" },
  { label: "Frameworks", key: "frameworks", icon: "</" },
  { label: "Tools", key: "tools", icon: "⚙" },
  { label: "Concepts", key: "concepts", icon: "◈" },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>
        <div className="skills-grid">
          {categories.map((cat) => (
            <div className="skill-card" key={cat.key}>
              <div className="skill-card-header">
                <span className="skill-icon">{cat.icon}</span>
                <h3 className="skill-label">{cat.label}</h3>
              </div>
              <div className="skill-tags">
                {skills[cat.key].map((item) => (
                  <span className="skill-tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
