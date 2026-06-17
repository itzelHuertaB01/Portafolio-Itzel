import { FaEnvelope, FaPhone, FaGithub } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner">
          <p className="section-label">Hablemos</p>
          <h2 className="section-title" style={{ margin: 0 }}>Contacto</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Disponibilidad inmediata. ¡No dudes en escribirme!
          </p>
          <div className="contact-links">
            <a href="mailto:itzel.huertabe@gmail.com" className="contact-link">
              <FaEnvelope className="icon" /> itzel.huertabe@gmail.com
            </a>
            <a href="tel:2204574080" className="contact-link">
              <FaPhone className="icon" /> 220-457-4080
            </a>
            <a
              href="https://github.com/ItzelHuertaB01"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <FaGithub className="icon" /> GitHub
            </a>
          </div>
          <div className="ref-card">
            <p className="ref-name">Javier Narváez Camarillo</p>
            <p className="ref-role">Asesor de estadías profesionales · Aloux</p>
            <p className="ref-tel">Tel. 224-111-1654</p>
          </div>
        </div>
      </div>
    </section>
  )
}
