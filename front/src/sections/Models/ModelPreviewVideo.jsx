import { useEffect, useRef } from 'react'

export default function ModelPreviewVideo({ src, poster, name, paused, hidden }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function syncPlayback() {
      if (paused || reducedMotion.matches || !visible || document.hidden) {
        video.pause()
        return
      }
      video.play().catch(() => {
        // Autoplay may be restricted; native controls remain available.
      })
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .35
      syncPlayback()
    }, { threshold: [0, .35] })
    observer.observe(video)
    reducedMotion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [paused])

  return (
    <video ref={ref} src={src} poster={poster} className="model-preview-video block w-full aspect-video object-contain"
      hidden={hidden} muted loop playsInline controls preload="none" aria-label={`Recorrido en video del modelo ${name}`}>
      Tu navegador no permite reproducir este video. <a href={src}>Abrir video</a>.
    </video>
  )
}
