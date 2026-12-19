import { sendLeadEmail } from "@/lib/sendLeadEmail"

/** Pedido recebido pelo formulário, independente de para onde ele é enviado. */
export type Lead = {
  name: string
  company: string
  email: string
  phone: string
  segment: string
  need: string
  subject: string
  problem: string
  process: string
  result: string
  deadline: string
  budget: string
  channel: string
}

/**
 * Ponto único de envio. Hoje usa o EmailJS.
 * Para integrar um CRM ou um agente de IA, troque o destino aqui: o formulário não muda.
 */
export function submitLead(lead: Lead) {
  const details: [string, string][] = [
    ["Necessidade", lead.need],
    ["Assunto", lead.subject],
    ["Segmento", lead.segment],
    ["Descrição do problema", lead.problem],
    ["Como o processo funciona hoje", lead.process],
    ["Resultado esperado", lead.result],
    ["Prazo estimado", lead.deadline],
    ["Faixa de investimento", lead.budget],
    ["Preferência de contato", lead.channel],
  ]
  return sendLeadEmail({
    title: `Novo desafio pelo site: ${lead.need}`,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    message: details.filter(([, value]) => value).map(([label, value]) => `${label}:\n${value}`).join("\n\n"),
    source: "Formulário do site",
  })
}
