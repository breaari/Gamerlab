import { useState } from 'react'
import { inspirationImages } from '../../config/media.js'
import MediaDialog from '../../components/MediaDialog/MediaDialog.jsx'
import './Inspiration.css'

const styles = [
  { title: 'Retro arcade', src: inspirationImages.retro, alt: 'Espacio retro con máquinas arcade, consolas y decoración pixel art' },
  { title: 'Minimalismo cálido', src: inspirationImages.minimal, alt: 'Dormitorio gamer con escritorio limpio y luz ambiental cálida' },
  { title: 'Cielo estrellado', src: inspirationImages.warmCloud, alt: 'Dormitorio con techo de nubes iluminadas en tonos cálidos' },
  { title: 'Atmósfera inmersiva', src: inspirationImages.blueCloud, alt: 'Dormitorio con techo de nubes azul y violeta y setup de tres monitores' },
]

export default function Inspiration() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="inspiracion" className="w-full section-space bg-obsidian wall-wash-right-violet">
      <div className="page-shell inspiration-layout">
        <div className="inspiration-heading">
          <h2 className="font-display section-title-large font-bold text-bone text-balance">Encontrá tu propio universo</h2>
          <p className="section-copy text-stone text-pretty">Distintas referencias de estilo para imaginar tu habitación. Adaptamos la ambientación, los materiales y las luces a tu personalidad.</p>
        </div>
        <div className="inspiration-grid">
          {styles.map((style, index) => (
            <button type="button" key={style.title} className="inspiration-tile" onClick={() => setSelected(index)} aria-label={`Ampliar: ${style.title}`}>
              <img src={style.src} alt={style.alt} loading="lazy" decoding="async" />
              <span className="inspiration-label">
                <span className="font-display font-bold">{style.title}</span>
                <span className="material-symbols-outlined" aria-hidden="true">fullscreen</span>
              </span>
            </button>
          ))}
        </div>
        {selected !== null && <MediaDialog title="Inspiración para tu espacio" images={styles} initialIndex={selected} onClose={() => setSelected(null)} />}
      </div>
    </section>
  )
}
