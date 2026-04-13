import { useEffect, useRef } from 'react'
import { useCountdown } from '../../hooks/useCountdown'
import { CountdownTimer } from '../countdown/CountdownTimer'
import { RegistrationForm } from '../form/RegistrationForm'
import { EVENT_CONFIG } from '../../config/event.config'
import './RegistrationSection.css'

export function RegistrationSection() {
  const { isExpired } = useCountdown()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.is-animate').forEach((el, i) => {
              setTimeout(() => el.classList.add('is-visible'), i * 150)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="registration" id="register" ref={sectionRef}>
      <div className="registration__glow" aria-hidden="true" />
      <div className="registration__container">

        <div className="registration__header is-animate">
          <span className="section-label">Registro</span>
          <h2 className="registration__title">
            {isExpired ? 'Registro cerrado' : 'Asegura tu lugar'}
          </h2>
          <p className="registration__subtitle">
            {isExpired
              ? EVENT_CONFIG.countdown.expirationMessage
              : 'El cupo es limitado. Regístrate antes de que expire el tiempo y forma parte de este evento.'}
          </p>
        </div>

        <div className="registration__countdown is-animate">
          <CountdownTimer />
        </div>

        <div className={`registration__form-wrapper is-animate ${isExpired ? 'registration__form-wrapper--expired' : ''}`}>
          {isExpired ? (
            <div className="registration__closed">
              <span className="registration__closed-icon">🔒</span>
              <p className="registration__closed-text">
                El formulario de registro ha cerrado.
              </p>
            </div>
          ) : (
            <div className="registration__form-card">
              <RegistrationForm />
            </div>
          )}
        </div>

      </div>
    </section>
  )
}