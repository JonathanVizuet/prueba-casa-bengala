import { useEffect, useRef } from 'react'
import { EVENT_CONFIG } from '../../config/event.config'
import './EventInfoSection.css'

export function EventInfoSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.is-animate').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 120)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="event-info" id="info" ref={sectionRef}>
      <div className="event-info__container">

        <div className="event-info__header is-animate">
          <span className="section-label">El evento</span>
          <h2 className="event-info__title">
            ¿Por qué asistir?
          </h2>
          <p className="event-info__description">
            {EVENT_CONFIG.description}
          </p>
        </div>

        <div className="event-info__highlights">
          {[
            {
              icon: '⚡',
              title: 'Productividad real',
              text: 'Casos de uso concretos de IA aplicada a code review, testing, documentación y arquitectura.',
            },
            {
              icon: '🧠',
              title: 'Visión estratégica',
              text: 'Cómo integrar IA en tu equipo sin perder calidad ni generar dependencia tecnológica.',
            },
            {
              icon: '🔧',
              title: 'Herramientas aplicables',
              text: 'Stack de herramientas probadas en equipos reales de desarrollo en LATAM.',
            },
          ].map((item) => (
            <div className="event-info__highlight-card is-animate" key={item.title}>
              <span className="event-info__highlight-icon">{item.icon}</span>
              <h3 className="event-info__highlight-title">{item.title}</h3>
              <p className="event-info__highlight-text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="event-info__speakers">
          <h2 className="event-info__speakers-title is-animate">Speakers</h2>
          <div className="event-info__speakers-grid">
            {EVENT_CONFIG.speakers.map((speaker) => (
              <div className="event-info__speaker-card is-animate" key={speaker.name}>
                <div className="event-info__speaker-avatar">
                  {speaker.name.charAt(0)}
                </div>
                <div className="event-info__speaker-info">
                  <span className="event-info__speaker-name">{speaker.name}</span>
                  <span className="event-info__speaker-role">{speaker.role}</span>
                  <p className="event-info__speaker-bio">{speaker.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}