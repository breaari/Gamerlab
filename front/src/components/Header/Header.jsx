import './Header.css'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between gap-3 sm:gap-6">
        <a href="#inicio" className="inline-flex items-center gap-3">
          <img src="/logoblanco.png" alt="GamerLab Studio" className="w-36 sm:w-44 xl:w-52 h-auto max-h-16 object-contain" />
        </a>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-9 text-sm font-medium text-bone/80">
          <a href="#atmosfera" className="hover:text-bone transition-colors">Atmósfera</a>
          <a href="#espacios" className="hover:text-bone transition-colors">Espacios</a>
          <a href="#modelos" className="hover:text-bone transition-colors">Modelos</a>
          <a href="#equipamiento" className="hover:text-bone transition-colors">Equipamiento</a>
          <a href="#contacto" className="hover:text-bone transition-colors">Contacto</a>
        </nav>

        <WhatsAppLink className="inline-flex shrink-0 items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-violetbrand hover:bg-violetsoft hover:text-obsidian text-bone text-sm font-semibold transition-colors">
          <span>WhatsApp</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_outward</span>
        </WhatsAppLink>
      </div>
    </header>
  )
}
