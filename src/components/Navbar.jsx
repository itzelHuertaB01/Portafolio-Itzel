const links = [
  { href: '#about', label: 'Sobre mí' },
  { href: '#skills', label: 'Habilidades' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#education', label: 'Formación' },
  { href: '#contact', label: 'Contacto' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <span className="nav-logo">IH.</span>
        <ul className="nav-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
