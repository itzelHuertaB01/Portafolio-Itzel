export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div>
        <div className="hero-avatar">IH</div>
        <p className="hero-subtitle">Desarrolladora Frontend &amp; Diseñadora UX/UI</p>
        <h1>
          Itzel <span>Huerta</span> Beristain
        </h1>
        <p className="hero-desc">
          Ingeniera en Desarrollo y Gestión de Software especializada en interfaces web responsivas
          y centradas en el usuario. Del prototipo en Figma a la implementación limpia con Vue.js y React.
        </p>
        <div className="hero-btns">
          <a href="#experience" className="btn-primary">Ver experiencia</a>
          <a href="#contact" className="btn-outline">Contactar</a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-dot" />
        scroll
      </div>
    </section>
  )
}
