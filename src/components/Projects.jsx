import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Portafolio</p>
          <h2 className="section-title">
            Proyectos <span>personales</span>
          </h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-name">
                {project.name}
                {project.status && (
                  <span className="project-badge">{project.status}</span>
                )}
              </div>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>
              <div className="project-role-block">
                <span className="project-role-label">Mi rol</span>
                <p className="project-role-text">{project.role}</p>
              </div>
              <div className="skill-tags">
                {project.tags.map((tag) => (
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
