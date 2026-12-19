/** Opções do campo "Tipo de solução" do formulário. */
export const needs = [
  "Agentes de IA",
  "Automação",
  "Bots",
  "Extensões",
  "Integrações",
  "Dashboards",
  "Planilhas inteligentes",
  "Sistemas personalizados",
  "MVP",
  "Sites",
  "Análise de dados",
  "Consultoria",
  "Outra necessidade",
] as const

export type Need = (typeof needs)[number]
