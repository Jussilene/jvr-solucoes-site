export const EMAIL = "jvr.solucoes8@gmail.com"
export const PHONE_LABEL = "(41) 99507-1438"
const WHATSAPP_NUMBER = "5541995071438"

export function whatsappUrl(message = "Olá! Vim pelo site da JVR e quero conversar sobre um projeto.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/** Link para o formulário com campos já preenchidos. */
export function contactLink(fields: { necessidade?: string; assunto?: string }) {
  const query = new URLSearchParams(Object.entries(fields).filter(([, value]) => value) as [string, string][]).toString()
  return query ? `/contato?${query}` : "/contato"
}
