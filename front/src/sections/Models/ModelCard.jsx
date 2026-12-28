import { useState } from 'react'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import MediaDialog from '../../components/MediaDialog/MediaDialog.jsx'
import ModelGallery from './ModelGallery.jsx'
import ModelPreviewVideo from './ModelPreviewVideo.jsx'

export default function ModelCard({ model, active, hidden }) {
  const [modal, setModal] = useState(null)
  const message = `Hola, quiero presupuesto para la escala ${model.name}.`
  const images = model.images.map((src, index) => ({
    src, alt: `${model.alt} — vista ${index + 1}`,
  }))

  return (
    <article className="model-card grid grid-cols-1 lg:grid-cols-2 items-center gap-6 min-w-0" data-active={active} hidden={hidden}>
      <div className="model-video-wrap min-w-0 overflow-hidden rounded-2xl">
        <ModelPreviewVideo src={model.video} poster={images[0].src} name={model.name} paused={modal !== null} />
      </div>
      <div className="model-details min-w-0 flex flex-col gap-4">
        <h3 className="font-display text-3xl font-bold text-bone">{model.name}</h3>
        <p className="section-copy text-stone">{model.description}</p>
        <ModelGallery images={images} name={model.name} onExpand={(index) => setModal({ type: 'image', index })} />
        <div className="model-cta flex flex-wrap items-center gap-3">
          <WhatsAppLink message={message} className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full ${model.buttonStyle} section-small font-semibold transition-colors`}>
            Solicitar presupuesto
          </WhatsAppLink>
        </div>
      </div>
      {modal && <MediaDialog title={`Modelo ${model.name}`} images={images} initialIndex={modal.index} onClose={() => setModal(null)} />}
    </article>
  )
}
