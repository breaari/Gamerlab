import { inspirationImages } from '../../config/media.js'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import { EQUIPMENT_MESSAGE } from '../../config/whatsapp.js'

export default function Equipment() {
  return (
    <section id="equipamiento" className="w-full section-space bg-obsidian full-led-violet">
      <div className="page-shell">

        <div className="grid grid-cols-1 lg:grid-cols-12 section-grid items-center">
          <div className="lg:col-span-6">
            <img src={inspirationImages.equipment} alt="Setup con triple monitor, PC gamer y periféricos" loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover rounded-2xl border border-hairline" />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display section-title font-bold text-bone text-balance">
              Completá tu habitación con equipamiento especializado
            </h2>
            <p className="section-copy text-stone leading-relaxed text-pretty">
              Integramos PC Gamer, monitores, periféricos, sillas o consolas PlayStation mediante nuestros proveedores.
            </p>
            <div>
              <WhatsAppLink message={EQUIPMENT_MESSAGE} className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-cyanaccent/70 text-cyanaccent hover:bg-cyanaccent hover:text-obsidian section-small font-semibold transition-colors">
                <span>Hablar por WhatsApp</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
