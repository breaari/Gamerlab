import { inspirationImages } from '../../config/media.js'
export default function Spaces() {
  return (
    <section id="espacios" className="w-full bg-obsidian full-led-dual">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="spaces-image">
          <img src={inspirationImages.spaces} alt="Dormitorio gamer con escritorio, revestimiento y estanterías a medida" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-transparent to-obsidian/75 pointer-events-none"></div>
          <div className="hidden lg:block absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-obsidian to-transparent pointer-events-none"></div>
        </div>
        <div className="spaces-copy flex flex-col justify-center gap-7">
          <h2 className="font-display section-title font-bold text-bone text-balance">
            Transformamos cualquier dormitorio en un espacio propio.
          </h2>
          <p className="section-copy text-stone leading-relaxed text-pretty">
            Proyectamos cada detalle desde cero: diseño conceptual, colocación de revestimientos, iluminación ambiental RGB, escritorios y estanterías a medida, y ocultamiento total de cableado.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-panel border border-cyanaccent/35 shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]">
              <span className="material-symbols-outlined text-cyanaccent text-[18px]" aria-hidden="true">layers</span>
              <span className="section-small font-medium text-bone">Revestimientos y acústica</span>
            </div>
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-panel border border-violetsoft/35 shadow-[0_0_20px_-6px_rgba(109,40,217,0.5)]">
              <span className="material-symbols-outlined text-violetsoft text-[18px]" aria-hidden="true">light_mode</span>
              <span className="section-small font-medium text-bone">Sistemas LED RGB</span>
            </div>
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-panel border border-violetsoft/35 shadow-[0_0_20px_-6px_rgba(109,40,217,0.5)]">
              <span className="material-symbols-outlined text-violetsoft text-[18px]" aria-hidden="true">desk</span>
              <span className="section-small font-medium text-bone">Mobiliario personalizado</span>
            </div>
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-panel border border-cyanaccent/35 shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]">
              <span className="material-symbols-outlined text-cyanaccent text-[18px]" aria-hidden="true">auto_awesome</span>
              <span className="section-small font-medium text-bone">Ambientación temática</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
