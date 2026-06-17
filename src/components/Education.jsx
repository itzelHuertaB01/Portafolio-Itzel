import { FaGraduationCap, FaBook, FaLaptopCode } from 'react-icons/fa'
import { education } from '../data'

const iconMap = {
  graduation: <FaGraduationCap />,
  book: <FaBook />,
  laptop: <FaLaptopCode />,
}

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Académico</p>
          <h2 className="section-title">
            Formación <span>académica</span>
          </h2>
        </div>
        <div className="edu-grid">
          {education.map((item) => (
            <div className="edu-card" key={item.degree}>
              <div className="edu-icon">{iconMap[item.iconKey]}</div>
              <div>
                <p className="edu-degree">{item.degree}</p>
                <p className="edu-school">{item.school}</p>
                <p className="edu-year">{item.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
