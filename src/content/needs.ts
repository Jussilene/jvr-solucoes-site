/** Opções do campo "Tipo de necessidade" do formulário. */
export const needs = [
  "Automação",
  "Inteligência artificial",
  "Sistema personalizado",
  "Integração",
  "Extensão ou bot",
  "Dashboard",
  "MVP",
  "Site ou plataforma",
  "Interesse em produto próprio",
  "Ainda não sei qual solução preciso",
] as const

export type Need = (typeof needs)[number]
