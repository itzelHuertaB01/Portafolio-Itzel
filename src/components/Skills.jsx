import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Tecnologías</p>
          <h2 className="section-title">Habilidades</h2>
        </div>
        <div className="skills-grid">
          {skills.map(({ category, tags }) => (
            <div className="skill-card" key={category}>
              <p className="skill-category">{category}</p>
              <div className="skill-tags">
                {tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
