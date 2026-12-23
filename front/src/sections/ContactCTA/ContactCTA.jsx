import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'
import ProjectForm from './ProjectForm.jsx'

export default function ContactCTA() {
  return (
    <section id="contacto" className="contact-section" aria-labelledby="contact-heading">
      <div id="iniciar-proyecto" className="page-shell contact-grid">
        <div className="contact-copy">
          <h2 id="contact-heading" className="font-display section-title-large font-bold text-bone text-balance">
            ¿Listo para diseñar tu propio espacio?
          </h2>
          <p className="section-copy text-stone text-pretty">
            Contanos las dimensiones de tu habitación y cómo querés vivirla. Armamos una propuesta integral a tu medida.
          </p>
          <div className="contact-direct">
            <WhatsAppLink className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-violetbrand hover:bg-cyanaccent hover:text-obsidian text-bone section-small font-semibold transition-colors">
              Quiero diseñar mi espacio
            </WhatsAppLink>
          </div>
        </div>
        <ProjectForm />
      </div>
    </section>
  )
}
