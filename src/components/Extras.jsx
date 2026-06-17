import { events, languages } from '../data'

export default function Extras() {
  return (
    <section id="extras">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Más</p>
          <h2 className="section-title">
            Eventos e <span>idiomas</span>
          </h2>
        </div>
        <div className="extras-grid">
          <div className="extras-card">
            <h3>Eventos y participación</h3>
            {events.map((event) => (
              <div className="event-item" key={event.name}>
                <span className="event-name">{event.name}</span>
                {event.org && <span className="event-org">{event.org}</span>}
              </div>
            ))}
          </div>
          <div className="extras-card">
            <h3>Idiomas</h3>
            {languages.map((lang) => (
              <div className="lang-item" key={lang.name}>
                <span className="lang-name">{lang.name}</span>
                <span className="lang-level">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
