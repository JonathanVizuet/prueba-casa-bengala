import { useEffect, useRef, useState } from 'react'
import { EVENT_CONFIG, GalleryImage } from '../../config/event.config'
import './GallerySection.css'

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.gallery__item').forEach((el, i) => {
              setTimeout(() => el.classList.add('gallery__item--visible'), i * 100)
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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <section className="gallery" id="gallery" ref={sectionRef}>
      <div className="gallery__container">

        <div className="gallery__header">
          <span className="section-label">Galería</span>
          <h2 className="gallery__title">El escenario del futuro</h2>
          <p className="gallery__subtitle">
            Un vistazo al entorno donde líderes tecnológicos están redefiniendo
            cómo se construye software con inteligencia artificial.
          </p>
        </div>

        <div className="gallery__grid">
          {EVENT_CONFIG.gallery.map((image, index) => (
            <button
              key={index}
              className="gallery__item"
              onClick={() => setSelectedImage(image)}
              aria-label={`Ver imagen: ${image.alt}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="gallery__image"
                loading="lazy"
              />
              <div className="gallery__overlay">
                <span className="gallery__overlay-icon">+</span>
              </div>
            </button>
          ))}
        </div>

      </div>

      {selectedImage && (
        <div
          className="gallery__lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Imagen ampliada"
        >
          <button
            className="gallery__lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Cerrar"
          >
            ✕
          </button>
          <img
            src={selectedImage.url.replace('w=800', 'w=1400')}
            alt={selectedImage.alt}
            className="gallery__lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="gallery__lightbox-caption">{selectedImage.alt}</p>
        </div>
      )}
    </section>
  )
}