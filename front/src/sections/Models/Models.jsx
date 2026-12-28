import { useEffect, useRef, useState } from 'react'
import ModelCard from './ModelCard.jsx'
import { models } from './models.js'
import './Models.css'

const desktopQuery = '(min-width: 1024px) and (min-height: 560px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function Models() {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const media = window.matchMedia(desktopQuery)
    let frame = 0
    function update() {
      frame = 0
      if (!media.matches) return
      const track = trackRef.current
      const stage = stageRef.current
      if (!track || !stage) return
      const top = parseFloat(getComputedStyle(stage).top) || 0
      const distance = track.offsetHeight - stage.offsetHeight
      if (distance <= 0) return
      const progress = Math.max(0, Math.min(1, (top - track.getBoundingClientRect().top) / distance))
      setActive(Math.round(progress * (models.length - 1)))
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

  function selectModel(index) {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return
    const top = parseFloat(getComputedStyle(stage).top) || 0
    const distance = track.offsetHeight - stage.offsetHeight
    const start = track.getBoundingClientRect().top + window.scrollY - top
    window.scrollTo({ top: start + distance * index / (models.length - 1), behavior: 'smooth' })
  }

  return (
    <section id="modelos" className="w-full section-space bg-obsidian wall-wash-left-cyan">
      <div ref={trackRef} className="models-track">
        <div ref={stageRef} className="page-shell models-stage">
          <div className="models-heading">
            <div className="models-intro">
              <h2 className="font-display section-title-large font-bold text-bone">Elegí tu escala de diseño</h2>
              <p className="section-copy text-stone">Tres categorías de transformación, más proyectos completamente a medida según tus dimensiones.</p>
            </div>
            <div className="models-switch" role="group" aria-label="Elegir escala de diseño">
              {models.map((model, index) => (
                <button type="button" key={model.name} aria-pressed={active === index} onClick={() => selectModel(index)}>
                  {model.name}
                </button>
              ))}
            </div>
          </div>
          <div className="models-cards">
            {models.map((model, index) => <ModelCard key={model.name} model={model} active={active === index} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
