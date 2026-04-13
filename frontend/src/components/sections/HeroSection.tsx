import { useEffect, useRef } from 'react'
import { EVENT_CONFIG } from '../../config/event.config'
import './HeroSection.css'

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    requestAnimationFrame(() => el.classList.add('hero--visible'))
  }, [])

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--left" aria-hidden="true" />
      <div className="hero__glow hero__glow--right" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          {EVENT_CONFIG.format}
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">IA para la</span>
          <span className="hero__title-line hero__title-line--accent">
            Alta Productividad
          </span>
          <span className="hero__title-line">en Software</span>
        </h1>

        <p className="hero__subtitle">{EVENT_CONFIG.subtitle}</p>

        <div className="hero__meta">
          <span className="hero__meta-item">
            <span className="hero__meta-icon">📅</span>
            {EVENT_CONFIG.date}
          </span>
          <span className="hero__meta-divider" />
          <span className="hero__meta-item">
            <span className="hero__meta-icon">🕐</span>
            {EVENT_CONFIG.time}
          </span>
        </div>

        <div className="hero__actions">
          <a href="#register" className="hero__cta-primary">
            Registrarme ahora
          </a>
          <a href="#info" className="hero__cta-secondary">
            Conocer más
          </a>
        </div>
      </div>
    </section>
  )
}