export default function ModelGallery({ images, name, selected, onSelect }) {
  return (
    <div className="model-gallery min-w-0" aria-label={`Galería ${name}`}>
      <div className="model-thumbnails grid grid-cols-3 gap-2">
        {images.map((item, index) => (
          <button type="button" className="relative block w-full min-w-0 overflow-hidden rounded-lg" key={item.src} aria-label={`Ver imagen ${index + 1} de ${name}`} aria-pressed={selected === index} onClick={() => onSelect(index)}>
            <img className="block w-full aspect-video object-cover" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  )
}
