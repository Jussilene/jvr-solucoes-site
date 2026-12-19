import type { LegalDoc } from "./types"

export const vulnerabilidades: LegalDoc = {
  title: "Comunicação de Vulnerabilidades",
  intro: "Encontrou uma possível falha de segurança neste site? Veja como nos avisar com responsabilidade.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "alcance",
      title: "Alcance",
      clauses: [
        "Esta página se aplica somente ao site www.jvrsolucoes.com.br.",
        "Sistemas de clientes, projetos hospedados em outros endereços e serviços de terceiros, como GitHub, EmailJS, Google e WhatsApp, não estão incluídos. Falhas nesses serviços devem ser comunicadas aos respectivos responsáveis.",
      ],
    },
    {
      id: "como-comunicar",
      title: "Como comunicar",
      clauses: [
        {
          text: "Escreva para jvr.solucoes8@gmail.com com o assunto \"Segurança\" e informe:",
          items: ["o endereço da página afetada;", "a descrição do problema e do possível impacto;", "os passos mínimos para reproduzi-lo;", "a data da observação e um meio de contato."],
        },
        "Não envie senhas, dados pessoais de terceiros ou informações obtidas indevidamente.",
      ],
    },
    {
      id: "conduta",
      title: "Conduta esperada",
      clauses: [
        "A observação deve se limitar ao uso normal do site e ao mínimo necessário para identificar o problema.",
        "Se encontrar dados de outras pessoas, interrompa a verificação, não os copie e nos avise.",
        "Pedimos que aguarde a avaliação e a correção antes de divulgar detalhes.",
      ],
    },
    {
      id: "nao-autorizado",
      title: "O que não está autorizado",
      clauses: [
        {
          text: "Esta página não autoriza testes invasivos. Não realize:",
          items: [
            "ataques de negação de serviço ou varreduras automatizadas em grande volume;",
            "engenharia social, phishing ou ataques físicos;",
            "envio de código malicioso ou mensagens em massa pelo formulário;",
            "acesso, alteração, extração ou exclusão de dados;",
            "qualquer ação que prejudique o site, fornecedores ou terceiros.",
          ],
        },
        "Testes mais profundos dependem de autorização prévia, expressa e por escrito.",
      ],
    },
    {
      id: "tratamento",
      title: "O que acontece depois",
      clauses: [
        "O relato será analisado conforme a gravidade e as informações disponíveis. Poderemos pedir esclarecimentos e informar o encaminhamento.",
        "No momento, a JVR não mantém programa de recompensas. O envio de um relato não gera direito a pagamento.",
      ],
    },
    {
      id: "incidentes",
      title: "Incidentes com dados pessoais",
      clauses: ["Se houver suspeita de incidente com dados pessoais, indique isso no início da mensagem. O caso será avaliado também conforme a LGPD."],
    },
  ],
}
