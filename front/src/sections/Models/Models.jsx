import ModelCard from './ModelCard.jsx'
import { models } from './models.js'

export default function Models() {
  return (
    <section id="modelos" className="w-full py-24 lg:py-32 bg-obsidian wall-wash-left-cyan">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-bone">Elegí tu escala de diseño</h2>
          <p className="text-base text-stone">Tres categorías de transformación, más proyectos completamente a medida según tus dimensiones.</p>
        </div>
        <div className="flex flex-col gap-2">
          {models.map((model) => <ModelCard key={model.name} model={model} />)}
        </div>
      </div>
    </section>
  )
}
