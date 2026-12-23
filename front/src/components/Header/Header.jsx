import { useEffect, useState } from 'react'
import './Header.css'
import WhatsAppLink from '../WhatsAppLink/WhatsAppLink.jsx'

const links = [
  { href: '#atmosfera', label: 'Atmósfera' },
  { href: '#espacios', label: 'Espacios' },
  { href: '#modelos', label: 'Modelos' },
  { href: '#equipamiento', label: 'Equipamiento' },
  { href: '#contacto', mobileHref: '#iniciar-proyecto', label: 'Contacto' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 1150px)')
    const closeAtDesktop = (event) => { if (event.matches) setMenuOpen(false) }
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false) }
    desktop.addEventListener('change', closeAtDesktop)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      desktop.removeEventListener('change', closeAtDesktop)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header className={`site-header fixed top-0 inset-x-0 z-50 ${menuOpen ? 'site-header-open' : ''}`}>
      <div className="header-shell">
        <a href="#inicio" className="header-logo" onClick={() => setMenuOpen(false)}>
          <img src="/logoblanco.png" alt="GamerLab Studio" />
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(({ href, label }) => (
            <a key={href} href={href} className="hover:text-bone transition-colors">{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <WhatsAppLink className="header-whatsapp inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-violetbrand hover:bg-violetsoft hover:text-obsidian text-bone font-semibold transition-colors">
            <span>WhatsApp</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_outward</span>
          </WhatsAppLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil" hidden={!menuOpen}>
        {links.map(({ href, mobileHref, label }) => (
          <a key={href} href={mobileHref ?? href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
