export const PHONE = '+94 78 510 4489'

export function whatsapp(message = 'Hi Zentalogic, I would like to talk about a project.') {
  return `https://wa.me/94785104489?text=${encodeURIComponent(message)}`
}
