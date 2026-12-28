import { inspirationImages } from '../../config/media.js'
import { useEffect, useRef, useState } from 'react'
import './Atmosphere.css'

const scenes = [
  {
    id: 'juego',
    label: 'COMPETITIVO',
    title: 'Inmersión & RGB Calibrado',
    image: inspirationImages.competitive,
    caption: 'Iluminación indirecta violeta y cian sin reflejos en pantalla, panelado acústico y cableado invisible.',
  },
  {
    id: 'streaming',
    label: 'CREACIÓN & STREAM',
    title: 'Fondo Escenográfico & Acústica',
    image: inspirationImages.stream,
    caption: 'Ambientación escenográfica con iluminación RGB, micrófono de brazo y un espacio pensado para crear contenido.',
  },
  {
    id: 'lounge',
    label: 'RELAX & CINE',
    title: 'Consola PlayStation & Cine',
    image: '/img_cine.webp',
    caption: 'Iluminación ambiental RGB, pantalla OLED, consola PlayStation y un espacio pensado para disfrutar del cine y el juego.',
  },
]

const desktopQuery = '(min-width: 1024px) and (min-height: 560px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function getScrollRange(track, stage) {
  if (!track || !stage || getComputedStyle(stage).position !== 'sticky') return null
  const top = parseFloat(getComputedStyle(stage).top) || 0
  const distance = track.offsetHeight - stage.offsetHeight
  if (distance <= 0) return null
  const start = track.getBoundingClientRect().top + window.scrollY - top
  return { start, distance }
}

export default function Atmosphere() {
  const scrollRef = useRef(null)
  const stageRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeScene = scenes[activeIndex]

  useEffect(() => {
    const media = window.matchMedia(desktopQuery)
    let frame = 0

    function update() {
      frame = 0
      if (!media.matches) return
      const range = getScrollRange(scrollRef.current, stageRef.current)
      if (!range) return
      const progress = Math.max(0, Math.min(1, (window.scrollY - range.start) / range.distance))
      setActiveIndex(Math.round(progress * (scenes.length - 1)))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    media.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', schedule)
    }
  }, [])

  function selectScene(index) {
    const range = window.matchMedia(desktopQuery).matches
      ? getScrollRange(scrollRef.current, stageRef.current)
      : null

    if (!range) {
      setActiveIndex(index)
      return
    }

    window.scrollTo({
      top: range.start + range.distance * index / (scenes.length - 1),
      behavior: 'smooth',
    })
  }

  return (
    <section id="atmosfera" className="w-full section-space bg-obsidian wall-wash-right-cyan">
      <div ref={scrollRef} className="atmosphere-scroll">
        <div ref={stageRef} className="page-shell atmosphere-stage">
          <div className="atmosphere-controls">
            <div>
              <h2 className="font-display section-title font-bold text-bone text-balance">
                Un mismo espacio, tres atmósferas
              </h2>
            </div>
            <div className="atmosphere-options" role="group" aria-label="Elegir atmósfera">
              {scenes.map((scene, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectScene(index)}
                    className={`atmosphere-option text-left p-5 rounded-2xl border transition-colors ${isActive ? 'bg-panel border-violetbrand text-bone' : 'bg-obsidian/50 border-hairline text-stone hover:text-bone'}`}
                  >
                    <span className={`font-mono text-xs uppercase block mb-1 ${isActive ? 'text-cyanaccent' : 'text-stone'}`}>{scene.label}</span>
                    <span className="font-display text-lg 2xl:text-xl font-bold block">{scene.title}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="atmosphere-media">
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
            <div className="atmosphere-description">
              <p className="section-small text-bone/90" aria-live="polite">
                <span key={activeScene.id} className="atmosphere-caption">{activeScene.caption}</span>
              </p>
            </div>
          </div>
          <div className="atmosphere-mobile-list">
            {scenes.map(scene => (
              <article className="atmosphere-mobile-scene" key={scene.id}>
                <div className="atmosphere-mobile-heading">
                  <p className="font-mono text-xs uppercase">{scene.label}</p>
                  <h3 className="font-display font-bold text-bone">{scene.title}</h3>
                </div>
                <img src={scene.image} alt={scene.title} loading="lazy" decoding="async" draggable={false} />
                <p className="section-small text-bone/90 atmosphere-mobile-caption">{scene.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
