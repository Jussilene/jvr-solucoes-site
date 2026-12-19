import type { LegalDoc } from "./types"

export const contratacao: LegalDoc = {
  title: "Condições de Contratação",
  intro: "Referência geral para projetos e serviços de tecnologia. As condições de cada trabalho são as da proposta aceita e do contrato.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "aplicacao",
      title: "Aplicação",
      clauses: [
        "Este documento é informativo e não substitui o contrato individual. Ele só integra uma contratação quando a proposta ou o contrato fizer referência expressa a ele.",
        "Em caso de divergência, prevalecem, nesta ordem, o contrato, a proposta aceita e estas condições, sempre respeitada a lei.",
      ],
    },
    {
      id: "diagnostico",
      title: "Diagnóstico e proposta",
      clauses: [
        "O trabalho começa pelo entendimento da necessidade. Diagnósticos aprofundados podem ser contratados como etapa própria.",
        "A proposta informa escopo, valores, prazos, premissas e validade. A contratação depende de aceite expresso das partes.",
      ],
    },
    {
      id: "escopo",
      title: "Escopo e requisitos",
      clauses: [
        "O escopo descreve o que será entregue e o que está excluído. Itens não descritos não são presumidos como incluídos.",
        "Requisitos devem ser registrados e validados pelo cliente antes do desenvolvimento da etapa correspondente.",
      ],
    },
    {
      id: "responsabilidades",
      title: "Responsabilidades das partes",
      clauses: [
        "Cabe à JVR executar o serviço com diligência técnica, comunicar riscos relevantes e cumprir as condições acordadas.",
        "Cabe ao cliente fornecer informações corretas, acessos, materiais autorizados, decisões e a participação necessária.",
      ],
    },
    {
      id: "cronograma",
      title: "Cronograma e dependências",
      clauses: [
        "Os prazos são definidos na proposta e consideram o cumprimento das dependências de ambas as partes.",
        "Atrasos na entrega de informações, acessos ou aprovações, ou em serviços de terceiros, podem exigir a revisão justificada do cronograma.",
      ],
    },
    {
      id: "alteracoes",
      title: "Alterações de escopo",
      clauses: ["Mudanças são avaliadas quanto a prazo, custo e impacto técnico. Elas só são executadas após registro e concordância das partes."],
    },
    {
      id: "valores",
      title: "Valores e pagamento",
      clauses: [
        "Valores, forma de pagamento, tributos, reajustes e encargos constam na proposta ou no contrato.",
        "Custos de infraestrutura, licenças, APIs e outros serviços de terceiros são informados separadamente quando não estiverem incluídos.",
      ],
    },
    {
      id: "entregas",
      title: "Entregas, homologação e aceite",
      clauses: [
        "Cada entrega é avaliada conforme os critérios definidos no escopo, no prazo de homologação acordado.",
        "O cliente deve registrar eventuais não conformidades de forma clara. O contrato define os efeitos do aceite e da ausência de manifestação.",
      ],
    },
    {
      id: "implantacao",
      title: "Implantação",
      clauses: ["A publicação em ambiente de produção ocorre conforme o plano acordado, com definição de responsáveis, acessos, cópias de segurança e forma de reversão quando aplicável."],
    },
    {
      id: "garantia",
      title: "Garantia e correções",
      clauses: [
        "O contrato define o período e o alcance da garantia sobre defeitos em relação ao escopo, sem prejuízo das garantias legais.",
        "Novas funções, mudanças de requisito e efeitos de alterações feitas por terceiros são tratados separadamente, salvo acordo diferente.",
      ],
    },
    {
      id: "manutencao",
      title: "Manutenção, suporte e SLA",
      clauses: [
        "Manutenção e suporte contínuos dependem de contratação e têm canais, horários e limites próprios.",
        "Níveis de serviço e prazos de atendimento (SLA) só se aplicam quando previstos expressamente em contrato.",
      ],
    },
    {
      id: "propriedade",
      title: "Licenciamento e propriedade intelectual",
      clauses: [
        "O contrato define a titularidade da solução, a licença de uso e as condições para cessão de direitos. Não há regra única para todos os projetos.",
        "Materiais e sistemas anteriores à contratação continuam pertencendo a quem já era o seu titular.",
      ],
    },
    {
      id: "codigo",
      title: "Código-fonte e componentes reutilizáveis",
      clauses: [
        "A entrega do código-fonte, seu formato e o momento em que ela ocorre são definidos em contrato.",
        "Componentes genéricos da JVR podem ser utilizados no projeto, com licença suficiente para o uso contratado e sem revelar informações do cliente em outros trabalhos.",
        "Componentes de terceiros e de código aberto seguem as respectivas licenças.",
      ],
    },
    {
      id: "infraestrutura",
      title: "Infraestrutura, IA e APIs externas",
      clauses: [
        "Serviços de hospedagem, inteligência artificial e APIs são prestados por terceiros e podem ter limites, custos, mudanças ou indisponibilidades próprias.",
        "A JVR informa as dependências relevantes conhecidas e responde por suas obrigações na escolha, configuração e integração conforme o contrato.",
        "Resultados de IA exigem validação proporcional ao risco, como descreve o documento Uso Responsável de IA.",
      ],
    },
    {
      id: "confidencialidade",
      title: "Confidencialidade",
      clauses: ["As partes devem proteger informações confidenciais recebidas. Regras específicas, prazos e acordos de sigilo constam no contrato."],
    },
    {
      id: "dados",
      title: "Dados pessoais e segurança",
      clauses: [
        "Quando houver dados pessoais, o contrato define os papéis das partes, as instruções, os suboperadores, as medidas de segurança e a comunicação de incidentes, conforme a LGPD.",
        "Controles de segurança são definidos de acordo com o risco. Nenhuma solução é apresentada como totalmente livre de vulnerabilidades.",
      ],
    },
    {
      id: "encerramento",
      title: "Suspensão, encerramento e rescisão",
      clauses: [
        "O contrato define as hipóteses de suspensão e rescisão, os avisos prévios e os efeitos financeiros, com oportunidade de regularização quando cabível.",
        "No encerramento, são apurados os serviços prestados, as entregas realizadas e os valores devidos a cada parte.",
      ],
    },
    {
      id: "devolucao",
      title: "Portabilidade e devolução de dados",
      clauses: ["Ao término, os dados do cliente devem ser devolvidos em formato acordado ou eliminados, ressalvada a conservação exigida ou permitida por lei. Migrações adicionais podem ser contratadas."],
    },
    {
      id: "responsabilidade-civil",
      title: "Responsabilidade civil",
      clauses: [
        "Cada parte responde pelos danos que causar, conforme a lei e o contrato.",
        "Limites de responsabilidade podem ser ajustados entre as partes quando a lei permitir. Eles não alcançam hipóteses em que a limitação seja proibida nem direitos assegurados ao consumidor.",
      ],
    },
    {
      id: "conflitos",
      title: "Resolução de conflitos",
      clauses: ["As partes buscarão solução direta e registrada. Persistindo o conflito, aplicam-se a lei brasileira e o foro definido no contrato, respeitadas as regras legais de competência e de proteção ao consumidor."],
    },
  ],
}
