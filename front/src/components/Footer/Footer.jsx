import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function Footer() {
  return (
    <footer id="contacto" className="pt-14 pb-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3.5">

            <img src="/logoblanco.png" alt="GamerLab Studio" className="w-52 h-auto max-h-20 object-contain" />
          </div>
          <p className="text-sm text-stone max-w-sm leading-relaxed">
            Estudio especializado en arquitectura interior, iluminación LED y ambientación integral de habitaciones gamer.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <span className="font-mono text-xs text-cyanaccent uppercase">Recorrido</span>
          <nav className="flex flex-col gap-2 text-sm text-stone">
            <a href="#atmosfera" className="hover:text-bone transition-colors">Atmósferas</a>
            <a href="#espacios" className="hover:text-bone transition-colors">Transformación</a>
            <a href="#modelos" className="hover:text-bone transition-colors">Escalas de diseño</a>
            <a href="#equipamiento" className="hover:text-bone transition-colors">Equipamiento</a>
          </nav>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-xs text-violetsoft uppercase">Contacto directo</span>
          <div className="flex flex-col gap-2 text-sm text-stone">
            <WhatsAppLink className="text-bone hover:text-cyanaccent transition-colors">WhatsApp · Asesoramiento personalizado</WhatsAppLink>
            <a href="https://www.instagram.com/gamerlabstudio/" target="_blank" rel="noopener noreferrer" className="hover:text-cyanaccent transition-colors">Instagram · @gamerlabstudio</a>
          </div>
        </div>
      </div>

      <div className="pt-4 select-none overflow-hidden">
        <p className="font-display font-extrabold text-[clamp(1.75rem,5.4vw,4.3rem)] leading-[0.88] tracking-tight text-bone/[0.07] text-center whitespace-nowrap">
          GAMER LAB STUDIO
        </p>
      </div>

      <div className="flex justify-end font-mono text-xs text-stone/75 uppercase">
        <span>Página web diseñada por Ariana Brea</span>
      </div>
      </div>
    </footer>
  )
}
