import { useEffect, useRef, useState } from 'react'
import './MediaDialog.css'

export default function MediaDialog({ title, images = [], initialIndex = 0, video, onClose }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(initialIndex)
  const item = images[index]
  const step = (direction) => setIndex((current) => (current + direction + images.length) % images.length)

  useEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={ref} className="media-dialog" aria-label={title}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        if (video || images.length < 2) return
        if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); step(1) }
      }}>
      <div className="media-dialog-panel">
        <div className="media-dialog-header">
          <h2 className="font-display font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar galería" className="media-dialog-close">×</button>
        </div>
        {video ? (
          <video src={video} poster={images[0]?.src} controls playsInline preload="metadata" className="media-dialog-video">
            Tu navegador no permite reproducir este video. <a href={video}>Abrir video</a>.
          </video>
        ) : item && (
          <div className="media-dialog-image">
            <img src={item.src} alt={item.alt} />
            {images.length > 1 && <>
              <button type="button" className="gallery-arrow gallery-prev" onClick={() => step(-1)} aria-label="Imagen anterior">‹</button>
              <button type="button" className="gallery-arrow gallery-next" onClick={() => step(1)} aria-label="Imagen siguiente">›</button>
            </>}
          </div>
        )}
        {!video && item && <p className="media-dialog-caption" aria-live="polite">{item.alt}{images.length > 1 && ` · ${index + 1} / ${images.length}`}</p>}
      </div>
    </dialog>
  )
}
