import { useState } from 'react'

export default function ModelGallery({ images, name, border, onExpand }) {
  const [index, setIndex] = useState(0)
  const step = (direction) => setIndex((current) => (current + direction + images.length) % images.length)
  return (
    <div className="model-gallery" aria-label={`Galería ${name}`}>
      <div className={`model-gallery-preview ${border}`}>
        <button type="button" className="model-gallery-enlarge" onClick={() => onExpand(index)} aria-label={`Ampliar imagen ${index + 1} de ${name}`}>
          <img src={images[index].src} alt={images[index].alt} loading="lazy" decoding="async" />
          <span className="model-gallery-expand-icon material-symbols-outlined" aria-hidden="true">fullscreen</span>
        </button>
        <button type="button" className="gallery-arrow gallery-prev" onClick={() => step(-1)} aria-label="Imagen anterior">‹</button>
        <button type="button" className="gallery-arrow gallery-next" onClick={() => step(1)} aria-label="Imagen siguiente">›</button>
      </div>
      <div className="model-thumbnails">
        {images.map((item, i) => (
          <button type="button" key={item.src} aria-pressed={index === i} aria-label={`Ver imagen ${i + 1} de ${name}`} onClick={() => setIndex(i)}>
            <img src={item.src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
        <span className="gallery-count" aria-live="polite">{index + 1} / {images.length}</span>
      </div>
    </div>
  )
}
