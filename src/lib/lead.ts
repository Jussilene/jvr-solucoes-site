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
  systems: string
  deadline: string
  budget: string
}

/** Remove caracteres de controle e sinais usados em marcação, para o texto chegar ao e-mail como texto. */
// eslint-disable-next-line no-control-regex
const plain = (value: string) => value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").replace(/</g, "‹").replace(/>/g, "›").trim()

/**
 * Ponto único de envio. Hoje usa o EmailJS.
 * Para integrar um CRM ou um agente de IA, troque o destino aqui: o formulário não muda.
 */
export function submitLead(input: Lead) {
  const lead = Object.fromEntries(Object.entries(input).map(([key, value]) => [key, plain(value)])) as Lead
  const details: [string, string][] = [
    ["Solução desejada", lead.need],
    ["Assunto", lead.subject],
    ["Segmento", lead.segment],
    ["Descrição do problema", lead.problem],
    ["Sistemas utilizados", lead.systems],
    ["Prazo desejado", lead.deadline],
    ["Faixa de investimento", lead.budget],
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
