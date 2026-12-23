import { whatsappUrl } from '../../config/whatsapp.js'
import './ProjectForm.css'

const transformationOptions = [
  'Transformación integral',
  'Mejorar mi espacio actual',
  'Necesito asesoramiento',
]

const modelOptions = ['Esencial', 'Avanzado', 'Signature', 'Todavía no lo sé']

function ChoiceGroup({ name, legend, options }) {
  return (
    <fieldset className="project-form-group">
      <legend>{legend}</legend>
      <div className="project-form-options">
        {options.map((option) => (
          <label key={option} className="project-form-option">
            <input type="radio" name={name} value={option} required />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ProjectForm() {
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const locality = String(data.get('locality') || '').trim()
    const dimensions = String(data.get('dimensions') || '').trim()
    if (!locality) {
      const input = event.currentTarget.elements.namedItem('locality')
      input.setCustomValidity('Ingresá tu localidad.')
      input.reportValidity()
      return
    }

    const message = [
      '¡Hola! Quiero diseñar mi espacio con GAMER LAB.',
      '',
      `Transformación: ${data.get('transformation')}`,
      `Modelo de interés: ${data.get('model')}`,
      `Dimensiones aproximadas: ${dimensions || 'A confirmar'}`,
      `Localidad: ${locality}`,
      '',
      'Me gustaría recibir asesoramiento para mi proyecto.',
    ].join('\n')

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit} aria-labelledby="project-form-heading">
      <div className="project-form-intro">
        <h3 id="project-form-heading" className="font-display font-bold text-bone">Contanos sobre tu proyecto</h3>
        <p className="section-small text-stone">Completá estas preguntas para preparar tu consulta de WhatsApp.</p>
      </div>

      <div className="project-form-grid">
        <ChoiceGroup name="transformation" legend="¿Qué tipo de transformación buscás?" options={transformationOptions} />
        <ChoiceGroup name="model" legend="¿Cuál es tu modelo preferido?" options={modelOptions} />

        <label className="project-form-field">
          <span>Dimensiones aproximadas <span className="project-form-optional">(opcional)</span></span>
          <input name="dimensions" type="text" maxLength={100} placeholder="Ej.: 3 × 4 metros" />
        </label>

        <label className="project-form-field">
          <span>¿En qué localidad estás?</span>
          <input name="locality" type="text" autoComplete="address-level2" maxLength={100} placeholder="Tu localidad" required onInput={(event) => event.currentTarget.setCustomValidity('')} />
        </label>
      </div>

      <div className="project-form-actions">
        <button type="submit" className="project-form-submit inline-flex items-center justify-center gap-2 rounded-full bg-violetbrand hover:bg-cyanaccent hover:text-obsidian text-bone font-semibold transition-colors">
          <span>Continuar por WhatsApp</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
        </button>
      </div>
    </form>
  )
}
