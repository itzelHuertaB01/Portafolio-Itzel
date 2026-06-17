import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Trayectoria</p>
          <h2 className="section-title">
            Experiencia <span>profesional</span>
          </h2>
        </div>
        <div className="timeline">
          {experience.map((exp) => (
            <div className="timeline-item" key={exp.company}>
              <div className="timeline-dot" />
              <div className="tl-card">
                <p className="tl-company">
                  {exp.company} · {exp.context}
                </p>
                <p className="tl-role">{exp.role}</p>
                {exp.periods.map((period) => (
                  <div key={period.date} style={{ marginTop: '0.75rem' }}>
                    <p className="tl-date">{period.date}</p>
                    <ul className="tl-list">
                      {period.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
