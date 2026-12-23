import ContactCTA from '../ContactCTA/ContactCTA.jsx'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import { EQUIPMENT_MESSAGE } from '../../config/whatsapp.js'

export default function Equipment() {
  return (
    <section id="equipamiento" className="pt-24 lg:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img src="/img_equipamientoespecializado.png" alt="Equipamiento y setup gamer profesional" className="w-full aspect-[16/10] object-cover rounded-2xl border border-hairline" />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-bone text-balance">
              Completá tu habitación con equipamiento especializado
            </h2>
            <p className="text-base text-stone leading-relaxed text-pretty">
              Integramos PC Gamer, monitores, periféricos, sillas o consolas PlayStation mediante nuestros proveedores.
            </p>
            <div>
              <WhatsAppLink message={EQUIPMENT_MESSAGE} className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-cyanaccent/70 text-cyanaccent hover:bg-cyanaccent hover:text-obsidian text-sm font-semibold transition-colors">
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
