import { inspirationImages } from '../../config/media.js'
import './Hero.css'
import WhatsAppLink from '../../components/WhatsAppLink/WhatsAppLink.jsx'

export default function Hero() {
  return (
    <section id="inicio" className="relative flex flex-col justify-end overflow-hidden">
      <img src={inspirationImages.hero} alt="Habitación gamer con luces violetas y cian y techo de nubes luminosas" fetchPriority="high" className="hero-background absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30"></div>

      <div className="hero-content relative z-10 mx-auto px-6 text-center flex flex-col items-center">
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-bone text-balance">
          Tu habitación puede ser otro universo.
        </h1>
        <p className="hero-description text-bone/85 text-pretty">
          Diseñamos y transformamos espacios para llevar tu experiencia gamer a otro nivel.
        </p>

        <div className="hero-actions flex flex-wrap items-center justify-center">
          <WhatsAppLink className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-violetbrand hover:bg-violetsoft hover:text-obsidian text-bone text-sm font-semibold transition-colors">
            <span>QUIERO TRANSFORMAR MI HABITACIÓN</span>
          </WhatsAppLink>

          <a href="#modelos" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-obsidian/65 border border-bone/25 hover:border-bone text-bone text-sm font-medium transition-colors">
            <span>Ver modelos</span>
          </a>
        </div>
      </div>
    </section>
  )
}
