import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function ModelCard({ model }) {
  const message = `Hola, quiero presupuesto para la escala ${model.name}.`

  return (
    <article className="model-card">
      <div className={`model-image overflow-hidden rounded-2xl ${model.imageBorder}`}>
        <img src={model.image} alt={model.alt} className="w-full aspect-[16/10] object-cover" />
      </div>
      <div className="flex flex-col gap-2">
        <span className={`font-mono text-xs uppercase ${model.labelColor}`}>{model.label}</span>
        <h3 className="font-display font-bold text-bone">{model.name}</h3>
        <p className="section-copy text-stone">{model.description}</p>
      </div>
      <div className="model-cta flex">
        <WhatsAppLink message={message} className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full ${model.buttonStyle} section-small font-semibold transition-colors`}>
          <span>Solicitar presupuesto</span>
        </WhatsAppLink>
      </div>
    </article>
  )
}
