import ContactCTA from '../ContactCTA/ContactCTA.jsx'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import { EQUIPMENT_MESSAGE } from '../../config/whatsapp.js'

export default function Equipment() {
  return (
    <section id="equipamiento" className="section-space">
      <div className="page-shell flex flex-col section-grid">

        <div className="grid grid-cols-1 lg:grid-cols-12 section-grid items-center">
          <div className="lg:col-span-6">
            <img src="/img_equipamientoespecializado.png" alt="Equipamiento y setup gamer profesional" className="w-full aspect-[16/10] object-cover rounded-2xl border border-hairline" />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display section-title font-bold text-bone text-balance">
              Completá tu habitación con equipamiento especializado
            </h2>
            <p className="section-copy text-stone leading-relaxed text-pretty">
              Integramos PC Gamer, monitores, periféricos, sillas o consolas PlayStation mediante nuestros proveedores.
            </p>
            <div>
              <WhatsAppLink message={EQUIPMENT_MESSAGE} className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-cyanaccent/70 text-cyanaccent hover:bg-cyanaccent hover:text-obsidian section-small font-semibold transition-colors">
                <span>Hablar por WhatsApp</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>

        <ContactCTA />
      </div>
    </section>
  )
}
