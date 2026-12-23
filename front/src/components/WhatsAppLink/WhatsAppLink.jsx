import { whatsappUrl } from '../../config/whatsapp.js'

export default function WhatsAppLink({ message, className, children }) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
