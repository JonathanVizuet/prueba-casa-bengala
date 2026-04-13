import { useEffect, useState } from 'react'
import { EVENT_CONFIG } from '../../config/event.config'
import './NavBar.css'

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <span className="navbar__logo">
          <span className="navbar__logo-accent">IA</span> Dev Summit
        </span>
        <ul className="navbar__links">
          <li><a href="#info" className="navbar__link">El evento</a></li>
          <li><a href="#gallery" className="navbar__link">Galería</a></li>
          <li><a href="#register" className="navbar__link navbar__link--cta">Registrarme</a></li>
        </ul>
      </div>
    </nav>
  )
}