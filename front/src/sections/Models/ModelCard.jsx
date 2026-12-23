import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function ModelCard({ model }) {
  const message = `Hola, quiero presupuesto para la escala ${model.name}.`

  return (
    <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className={`lg:col-span-4 overflow-hidden rounded-2xl ${model.imageBorder}`}>
        <img src={model.image} alt={model.alt} className="w-full aspect-[16/10] object-cover" />
      </div>
      <div className="lg:col-span-5 flex flex-col gap-2">
        <span className={`font-mono text-xs uppercase ${model.labelColor}`}>{model.label}</span>
        <h3 className="font-display text-2xl lg:text-3xl font-bold text-bone">{model.name}</h3>
        <p className="text-base text-stone">{model.description}</p>
      </div>
      <div className="lg:col-span-3 flex lg:justify-end">
        <WhatsAppLink message={message} className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full ${model.buttonStyle} text-sm font-semibold transition-colors`}>
          <span>Solicitar presupuesto</span>
        </WhatsAppLink>
      </div>
    </article>
  )
}
