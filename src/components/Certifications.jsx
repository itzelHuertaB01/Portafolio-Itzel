import { FaShieldAlt, FaDatabase, FaSyncAlt } from 'react-icons/fa'
import { certifications } from '../data'

const iconMap = {
  shield: <FaShieldAlt />,
  database: <FaDatabase />,
  sync: <FaSyncAlt />,
}

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Logros</p>
          <h2 className="section-title">Certificaciones</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="cert-card" key={cert.name}>
              <div className="cert-icon">{iconMap[cert.iconKey]}</div>
              <p className="cert-name">{cert.name}</p>
              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
