import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function Footer() {
  return (
    <footer id="pie" className="pt-14 pb-10 overflow-hidden">
        <div className="page-shell flex flex-col section-grid">
      <div className="footer-grid items-start">
        <div className="footer-brand flex flex-col gap-4">
          <div className="flex items-center gap-3.5">

            <img src="/logoblanco.png" alt="Gamer Lab" className="w-52 h-auto max-h-20 object-contain" />
          </div>
          <p className="section-small text-stone max-w-sm leading-relaxed">
            Estudio especializado en arquitectura interior, iluminación LED y ambientación integral de habitaciones gamer.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs text-cyanaccent uppercase">Recorrido</span>
          <nav className="flex flex-col gap-2 section-small text-stone">
            <a href="#atmosfera" className="hover:text-bone transition-colors">Atmósferas</a>
            <a href="#espacios" className="hover:text-bone transition-colors">Transformación</a>
            <a href="#modelos" className="hover:text-bone transition-colors">Escalas de diseño</a>
            <a href="#inspiracion" className="hover:text-bone transition-colors">Inspiración</a>
            <a href="#equipamiento" className="hover:text-bone transition-colors">Equipamiento</a>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs text-violetsoft uppercase">Contacto directo</span>
          <div className="flex flex-col gap-2 section-small text-stone">
            <WhatsAppLink className="text-bone hover:text-cyanaccent transition-colors">WhatsApp · Asesoramiento personalizado</WhatsAppLink>
            <a href="https://www.instagram.com/gamerlabstudio/" target="_blank" rel="noopener noreferrer" className="hover:text-cyanaccent transition-colors">Instagram · @gamerlabstudio</a>
          </div>
        </div>
      </div>

      <div className="pt-4 select-none overflow-hidden">
        <p className="font-display font-extrabold footer-wordmark tracking-tight text-bone/[0.07] text-center">
          GAMER LAB
        </p>
      </div>

      <div className="flex justify-end font-mono text-xs text-stone/75 uppercase">
        <span>Página web diseñada por Ariana Brea</span>
      </div>
      </div>
    </footer>
  )
}
