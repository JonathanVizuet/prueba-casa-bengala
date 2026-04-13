import { useCountdown } from '../../hooks/useCountdown'
import { EVENT_CONFIG } from '../../config/event.config'
import './CountdownTimer.css'

export function CountdownTimer() {
  const { formatted, isExpired } = useCountdown()

  if (isExpired) {
    return (
      <div className="countdown countdown--expired">
        <p className="countdown__expiration-message">
          {EVENT_CONFIG.countdown.expirationMessage}
        </p>
      </div>
    )
  }

  return (
    <div className="countdown">
      <p className="countdown__label">El registro cierra en</p>
      <div className="countdown__timer">
        <div className="countdown__unit">
          <span className="countdown__number">{formatted.hours}</span>
          <span className="countdown__unit-label">horas</span>
        </div>
        <span className="countdown__separator">:</span>
        <div className="countdown__unit">
          <span className="countdown__number">{formatted.minutes}</span>
          <span className="countdown__unit-label">minutos</span>
        </div>
        <span className="countdown__separator">:</span>
        <div className="countdown__unit">
          <span className="countdown__number countdown__number--seconds">
            {formatted.seconds}
          </span>
          <span className="countdown__unit-label">segundos</span>
        </div>
      </div>
    </div>
  )
}