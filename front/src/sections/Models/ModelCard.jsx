import { useState } from 'react'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import MediaDialog from '../../components/MediaDialog/MediaDialog.jsx'
import ModelGallery from './ModelGallery.jsx'
import './Models.css'

export default function ModelCard({ model }) {
  const [modal, setModal] = useState(null)
  const message = `Hola, quiero presupuesto para la escala ${model.name}.`
  const images = model.images.map((src, index) => ({
    src, alt: `${model.alt} — vista ${index + 1}`,
  }))

  return (
    <article className="model-card">
      <ModelGallery images={images} name={model.name} border={model.imageBorder}
        onExpand={(index) => setModal({ type: 'image', index })} />
      <div className="model-details">
        <h3 className="font-display font-bold text-bone">{model.name}</h3>
        <p className="section-copy text-stone">{model.description}</p>
        <div className="model-cta">
          <button type="button" className="model-video-button" onClick={() => setModal({ type: 'video' })}>
            <span aria-hidden="true" className="material-symbols-outlined">play_circle</span>
            Ver recorrido en video
          </button>
          <WhatsAppLink message={message} className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full ${model.buttonStyle} section-small font-semibold transition-colors`}>
            Solicitar presupuesto
          </WhatsAppLink>
        </div>
      </div>
      {modal && <MediaDialog title={`Modelo ${model.name}`} images={images} initialIndex={modal.index}
        video={modal.type === 'video' ? model.video : null} onClose={() => setModal(null)} />}
    </article>
  )
}
