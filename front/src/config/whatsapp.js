// Replace the placeholder number with the business WhatsApp number (international format, digits only).
export const WHATSAPP_NUMBER = '5491100000000'
export const PROJECT_MESSAGE = "Hola, conocí GAMER LAB STUDIO a través de su página web y quisiera recibir asesoramiento para transformar mi habitación en un espacio gamer."
export const EQUIPMENT_MESSAGE = "Hola, conocí GAMER LAB a través de su página web y quisiera recibir asesoramiento para transformar mi habitación en un espacio gamer."

export function whatsappUrl(message = PROJECT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
