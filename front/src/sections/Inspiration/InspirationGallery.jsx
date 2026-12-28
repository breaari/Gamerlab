import { useEffect, useRef, useState } from 'react'
import './InspirationGallery.css'

export default function InspirationGallery({ images, initialIndex, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touchStart = useRef(null)
  const [index, setIndex] = useState(initialIndex)
  const item = images[index]

  function step(direction) {
    setIndex(current => (current + direction + images.length) % images.length)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  return (
    <dialog ref={dialogRef} className="inspiration-viewer" aria-label="Galería de inspiración"
      onCancel={event => { event.preventDefault(); onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); step(1) }
      }}>
      <div className="inspiration-viewer-layout">
        <header className="inspiration-viewer-header">
          <h2 className="font-display font-bold" aria-live="polite">{item.title}</h2>
          <div className="inspiration-viewer-actions">
            <span className="inspiration-viewer-count" aria-label={`Imagen ${index + 1} de ${images.length}`}>
              {String(index + 1).padStart(2, '0')} <span>/</span> {String(images.length).padStart(2, '0')}
            </span>
            <button ref={closeRef} type="button" className="inspiration-viewer-close" onClick={onClose} aria-label="Cerrar galería">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </div>
        </header>

        <div className="inspiration-viewer-stage"
          onTouchStart={event => {
            const touch = event.touches[0]
            touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
          }}
          onTouchCancel={() => { touchStart.current = null }}
          onTouchEnd={event => {
            const start = touchStart.current
            touchStart.current = null
            if (!start || event.touches.length) return
            const touch = event.changedTouches[0]
            const dx = touch.clientX - start.x
            const dy = touch.clientY - start.y
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1)
          }}>
          <button type="button" className="inspiration-viewer-arrow inspiration-viewer-prev" aria-label="Imagen anterior" onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7" /></svg>
          </button>
          <figure className="inspiration-viewer-photo">
            <img key={item.src} src={item.src} alt={item.alt} draggable="false" />
          </figure>
          <button type="button" className="inspiration-viewer-arrow inspiration-viewer-next" aria-label="Imagen siguiente" onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 5 7 7-7 7" /></svg>
          </button>
        </div>

        <footer className="inspiration-viewer-footer">
          <p className="inspiration-viewer-caption">{item.alt}</p>
          <div className="inspiration-viewer-thumbnails" role="group" aria-label="Elegir imagen">
            {images.map((image, i) => (
              <button type="button" key={image.src} aria-label={`Ver ${image.title}`} aria-pressed={index === i} onClick={() => setIndex(i)}>
                <img src={image.src} alt="" draggable="false" />
              </button>
            ))}
          </div>
        </footer>
      </div>
    </dialog>
  )
}
