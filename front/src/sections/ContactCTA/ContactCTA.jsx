import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import { EQUIPMENT_MESSAGE } from '../../config/whatsapp.js'

export default function ContactCTA() {
  return (
    <div className="py-8 text-center flex flex-col items-center gap-5 max-w-2xl mx-auto">
      <h2 className="font-display text-3xl lg:text-5xl font-bold text-bone text-balance">
        ¿Listo para diseñar tu propio espacio?
      </h2>
      <p className="text-base text-stone text-pretty">
        Contanos las dimensiones de tu habitación y cómo querés vivirla. Armamos una propuesta integral a tu medida.
      </p>
      <div className="pt-2">
        <WhatsAppLink message={EQUIPMENT_MESSAGE} className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-violetbrand hover:bg-cyanaccent hover:text-obsidian text-bone text-sm font-semibold transition-colors">
          <span>Iniciar proyecto por WhatsApp</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
        </WhatsAppLink>
      </div>
    </div>
  )
}
