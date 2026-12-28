import { useCallback, useEffect, useRef, useState } from 'react'
import ModelCard from './ModelCard.jsx'
import { models } from './models.js'

const desktopQuery = '(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'

export default function Models() {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const [{ active, previous }, setSelection] = useState({ active: 0, previous: null })
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches)

  const changeModel = useCallback((index, animated = true) => {
    setSelection(current => current.active === index
      ? current
      : { active: index, previous: animated ? current.active : null })
  }, [])

  useEffect(() => {
    if (previous === null) return
    const timer = window.setTimeout(() => {
      setSelection(current => ({ ...current, previous: null }))
    }, 950)
    return () => window.clearTimeout(timer)
  }, [active, previous])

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
      changeModel(Math.round(progress * (models.length - 1)), getComputedStyle(stage).position === 'sticky')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const updateMedia = () => { setDesktop(media.matches); schedule() }
    media.addEventListener('change', updateMedia)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', updateMedia)
    }
  }, [changeModel])

  function selectModel(index) {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return
    const top = parseFloat(getComputedStyle(stage).top) || 0
    const distance = track.offsetHeight - stage.offsetHeight
    if (distance <= 0) { changeModel(index, false); return }
    const start = track.getBoundingClientRect().top + window.scrollY - top
    window.scrollTo({ top: start + distance * index / (models.length - 1), behavior: 'smooth' })
  }

  return (
    <section id="modelos" className="w-full section-space bg-obsidian wall-wash-left-cyan">
      <div ref={trackRef} className="models-track">
        <div ref={stageRef} className="page-shell models-stage flex flex-col gap-8">
          <div className="models-heading flex flex-col gap-5">
            <div className="models-intro flex flex-col gap-3">
              <h2 className="font-display section-title-large font-bold text-bone">Elegí tu escala de diseño</h2>
              <p className="section-copy text-stone">Tres categorías de transformación, más proyectos completamente a medida según tus dimensiones.</p>
            </div>
            <div className="models-switch flex flex-wrap items-center gap-2 rounded-full" hidden={!desktop} role="group" aria-label="Elegir escala de diseño">
              {models.map((model, index) => (
                <button type="button" key={model.name} className={`rounded-full px-4 py-2 text-sm font-semibold ${active === index ? 'bg-cyanaccent text-obsidian' : 'bg-atelier text-stone'}`} aria-pressed={active === index} onClick={() => selectModel(index)}>
                  {model.name}
                </button>
              ))}
            </div>
          </div>
          <div className="models-cards flex flex-col gap-12">
            {models.map((model, index) => <ModelCard key={model.name} model={model} active={active === index} leaving={desktop && previous === index} hidden={desktop && active !== index && previous !== index} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
