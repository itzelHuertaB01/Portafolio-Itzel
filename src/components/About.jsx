import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaGlobe } from 'react-icons/fa'
import photo from '../assets/photo.jpg'

const contactInfo = [
  { icon: <FaMapMarkerAlt />, content: 'Tecamachalco, Puebla' },
  { icon: <FaEnvelope />, content: 'itzel.huertabe@gmail.com', href: 'mailto:itzel.huertabe@gmail.com' },
  { icon: <FaPhone />, content: '220-457-4080' },
  { icon: <FaGithub />, content: 'github.com/ItzelHuertaB01', href: 'https://github.com/ItzelHuertaB01', external: true },
  { icon: <FaGlobe />, content: 'Español (Nativo) · Inglés (Intermedio)' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Perfil</p>
          <h2 className="section-title">
            Sobre <span>mí</span>
          </h2>
        </div>
        <div className="about-grid">
          <div className="about-photo-wrap">
            <img src={photo} alt="Itzel Huerta Beristain" className="about-photo" />
          </div>
          <div className="about-text">
            <p>
              Recién egresada con experiencia en el ciclo completo de desarrollo frontend: desde el
              diseño de prototipos de alta fidelidad en Figma hasta la implementación con Vue.js y
              React, el consumo de APIs REST y la optimización del rendimiento.
            </p>
            <p>
              Habituada al trabajo colaborativo bajo metodología Scrum, al control de versiones con
              Git y a la documentación técnica de los proyectos. Disponibilidad inmediata.
            </p>
          </div>
          <ul className="info-list">
            {contactInfo.map(({ icon, content, href, external }) => (
              <li key={content}>
                <span className="icon">{icon}</span>
                {href ? (
                  <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
                    {content}
                  </a>
                ) : (
                  <span>{content}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
