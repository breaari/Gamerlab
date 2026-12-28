import Header from './components/Header/Header.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Manifesto from './sections/Manifesto/Manifesto.jsx'
import Atmosphere from './sections/Atmosphere/Atmosphere.jsx'
import Spaces from './sections/Spaces/Spaces.jsx'
import Models from './sections/Models/Models.jsx'
import Inspiration from './sections/Inspiration/Inspiration.jsx'
import Equipment from './sections/Equipment/Equipment.jsx'
import ContactCTA from './sections/ContactCTA/ContactCTA.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Manifesto />
        <Atmosphere />
        <Spaces />
        <Models />
        <Inspiration />
        <Equipment />
        <div className="w-full bg-obsidian closing-glow">
          <ContactCTA />
          <Footer />
        </div>
      </main>
    </div>
  )
}
