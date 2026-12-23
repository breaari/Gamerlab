import { useState } from 'react'
import './Atmosphere.css'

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
  const [activeIndex, setActiveIndex] = useState(0)
  const activeScene = scenes[activeIndex]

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
            {scenes.map((scene, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`text-left p-5 rounded-2xl border transition-colors ${isActive ? 'bg-panel border-violetbrand text-bone' : 'bg-obsidian/50 border-hairline text-stone hover:text-bone'}`}
                >
                  <span className={`font-mono text-xs uppercase block mb-1 ${isActive ? 'text-cyanaccent' : 'text-stone'}`}>{scene.label}</span>
                  <span className="font-display text-lg font-bold block">{scene.title}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-4">
          <div className="atmosphere-viewport rounded-2xl border border-hairline bg-obsidian">
            <div
              className="atmosphere-track"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {scenes.map((scene, index) => (
                <div
                  key={scene.id}
                  className="atmosphere-slide"
                  aria-hidden={activeIndex !== index}
                >
                  <img src={scene.image} alt={scene.title} draggable={false} />
                </div>
              ))}
            </div>
          </div>
          <div className="px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-bone/90" aria-live="polite">
              <span key={activeScene.id} className="atmosphere-caption">{activeScene.caption}</span>
            </p>
            <span className="font-mono text-xs uppercase text-cyanaccent shrink-0">ESCENA ACTIVA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
