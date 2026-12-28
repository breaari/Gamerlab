export default function ModelGallery({ images, name, onExpand }) {
  return (
    <div className="model-gallery" aria-label={`Galería ${name}`}>
      <div className="model-thumbnails">
        {images.map((item, index) => (
          <button type="button" key={item.src} aria-label={`Ampliar imagen ${index + 1} de ${name}`} onClick={() => onExpand(index)}>
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            <span className="model-thumbnail-expand" aria-hidden="true">+</span>
          </button>
        ))}
      </div>
    </div>
  )
}
