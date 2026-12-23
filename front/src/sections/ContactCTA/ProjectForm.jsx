import { whatsappUrl } from '../../config/whatsapp.js'
import './ProjectForm.css'

const transformationOptions = [
  'Escala Esencial',
  'Escala Avanzado',
  'Escala Signature',
  'Proyecto 100% a medida',
]

function Field({ name, label, type = 'text', placeholder, autoComplete, required = false, maxLength = 120 }) {
  return (
    <label className="project-form-field" htmlFor={name}>
      <span>{label}</span>
      <input id={name} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete}
        required={required} maxLength={maxLength} onInput={(event) => event.currentTarget.setCustomValidity('')} />
    </label>
  )
}

export default function ProjectForm() {
  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (name) => String(data.get(name) || '').trim()
    for (const name of ['nombre', 'apellido', 'telefono', 'email']) {
      if (!value(name)) {
        const input = form.elements.namedItem(name)
        input.setCustomValidity('Completá este campo.')
        input.reportValidity()
        return
      }
    }
    const message = [
      '¡Hola! Quiero diseñar mi espacio con GAMER LAB.',
      '',
      `Nombre y apellido: ${value('nombre')} ${value('apellido')}`,
      `Teléfono: ${value('telefono')}`,
      `Mail: ${value('email')}`,
      `Transformación: ${value('transformacion')}`,
      `Dimensiones aproximadas: ${value('dimensiones') || 'A confirmar'}`,
      ...(value('mensaje') ? [`Sobre mi espacio: ${value('mensaje')}`] : []),
    ].join('\n')
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form id="contact-form" className="project-form" onSubmit={handleSubmit} aria-label="Formulario de consulta" aria-describedby="contact-submit-note">
      <div className="project-form-grid">
        <Field name="nombre" label="Nombre" placeholder="Tu nombre" autoComplete="given-name" required />
        <Field name="apellido" label="Apellido" placeholder="Tu apellido" autoComplete="family-name" required />
        <Field name="telefono" label="Teléfono" type="tel" placeholder="+54 9 11 ..." autoComplete="tel" required maxLength={40} />
        <Field name="email" label="Mail" type="email" placeholder="tu@mail.com" autoComplete="email" required maxLength={254} />
        <label className="project-form-field" htmlFor="transformacion">
          <span>¿Qué tipo de transformación buscás?</span>
          <select id="transformacion" name="transformacion" defaultValue={transformationOptions[0]}>
            {transformationOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <Field name="dimensiones" label={<>Dimensiones aproximadas <span className="project-form-optional">(opcional)</span></>}
          placeholder="Ej: 3,5m x 4m" />
      </div>
      <label className="project-form-field" htmlFor="mensaje">
        <span>Contanos más sobre tu espacio</span>
        <textarea id="mensaje" name="mensaje" rows={4} maxLength={1500} placeholder="Escribí acá tus ideas, estilo o requerimientos..." />
      </label>
      <div className="project-form-actions">
        <p id="contact-submit-note" className="project-form-note">Se abrirá WhatsApp con tu consulta lista para enviar.</p>
        <button type="submit" className="project-form-submit">Enviar consulta</button>
      </div>
    </form>
  )
}
