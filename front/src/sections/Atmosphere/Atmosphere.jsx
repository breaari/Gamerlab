import { useState } from 'react'

const scenes = [
  {
    id: 'juego',
    label: 'COMPETITIVO',
    title: 'Inmersión & RGB Calibrado',
    image: '/img_hero.png',
    caption: 'Iluminación indirecta violeta y cian sin reflejos en pantalla, panelado acústico y cableado invisible.',
  },
  {
    id: 'streaming',
    label: 'CREACIÓN & STREAM',
    title: 'Fondo Escenográfico & Acústica',
    image: '/img_stream.jpg',
    caption: 'Fondo escenográfico con profundidad de campo, acústica controlada y luz de recorte lista para transmitir.',
  },
  {
    id: 'lounge',
    label: 'RELAX & CINE',
    title: 'Consola PlayStation & Cine',
    image: '/img_cine.jpg',
    caption: 'Ambientación de bajo contraste para consola PlayStation, pantalla OLED y sesiones de cine nocturno.',
  },
]

export default function Atmosphere() {
  const [activeId, setActiveId] = useState(scenes[0].id)
  const activeScene = scenes.find((scene) => scene.id === activeId)

  return (
    <section id="atmosfera" className="w-full py-24 lg:py-32 bg-obsidian wall-wash-right-cyan">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-7">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-bone text-balance">
              Un mismo espacio, tres atmósferas
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {scenes.map((scene) => {
              const isActive = scene.id === activeId
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(scene.id)}
                  className={`text-left p-5 rounded-2xl border transition-colors ${isActive ? 'bg-panel border-violetbrand text-bone' : 'bg-obsidian/50 border-hairline text-stone hover:text-bone'}`}
                >
                  <span className={`font-mono text-xs uppercase block mb-1 ${isActive ? 'text-cyanaccent' : 'text-stone'}`}>{scene.label}</span>
                  <span className="font-display text-lg font-bold block">{scene.title}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-2xl overflow-hidden border border-hairline bg-obsidian">
            <img src={activeScene.image} alt={activeScene.title} className="w-full aspect-[16/10] object-cover" />
          </div>
          <div className="px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-bone/90" aria-live="polite">{activeScene.caption}</p>
            <span className="font-mono text-xs uppercase text-cyanaccent shrink-0">ESCENA ACTIVA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
