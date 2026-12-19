import type { LegalDoc } from "./types"

export const usoDeIA: LegalDoc = {
  title: "Uso Responsável de IA",
  intro: "Princípios que orientam o desenvolvimento e o uso de soluções com inteligência artificial pela JVR.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "finalidade",
      title: "Finalidade",
      clauses: [
        "A inteligência artificial deve cumprir uma função definida, compatível com a necessidade do cliente e com a lei.",
        "Quando uma solução mais simples resolver o problema com segurança, ela deve ser considerada.",
      ],
    },
    {
      id: "limitacoes-da-ia",
      title: "Erros e limitações",
      clauses: [
        "Sistemas de IA podem apresentar respostas incorretas, incompletas, desatualizadas ou enviesadas, inclusive com aparência de certeza.",
        "O desempenho varia conforme os dados, o contexto e o modelo utilizado. Resultados observados em testes não são garantia de resultados futuros.",
      ],
    },
    {
      id: "validacao",
      title: "Validação humana",
      clauses: [
        "Resultados que influenciem decisões financeiras, fiscais, jurídicas, trabalhistas, de saúde ou que afetem direitos de pessoas devem ser conferidos por profissional habilitado ou responsável designado.",
        "Os pontos de revisão são definidos no escopo de cada projeto.",
      ],
    },
    {
      id: "dados",
      title: "Proteção de dados",
      clauses: ["O uso de dados pessoais em IA deve observar a LGPD, com finalidade definida, base legal, limitação ao necessário e medidas de segurança. Sempre que possível, testes devem usar dados fictícios ou anonimizados."],
    },
    {
      id: "confidencialidade",
      title: "Confidencialidade",
      clauses: ["Informações confidenciais não devem ser inseridas em ferramentas de IA sem autorização e sem avaliação das condições do fornecedor sobre retenção e treinamento."],
    },
    {
      id: "usos-ilicitos",
      title: "Usos não aceitos",
      clauses: [
        {
          text: "A JVR pode recusar ou interromper projetos destinados a:",
          items: [
            "fraude, desinformação ou falsificação de identidade;",
            "discriminação ilícita;",
            "vigilância ilegal ou coleta indevida de dados;",
            "violação de sistemas ou de direitos de terceiros;",
            "qualquer outra finalidade ilícita.",
          ],
        },
      ],
    },
    {
      id: "terceiros",
      title: "Direitos de terceiros",
      clauses: ["Conteúdos usados ou gerados por IA devem respeitar direitos autorais, marcas, imagem e demais direitos. O cliente deve ter autorização para os materiais que fornecer."],
    },
    {
      id: "supervisao",
      title: "Supervisão",
      clauses: ["Soluções em uso devem ter responsáveis identificados, registro compatível com o risco e uma forma de corrigir ou suspender o funcionamento quando necessário."],
    },
    {
      id: "transparencia",
      title: "Transparência",
      clauses: [
        "Pessoas que interagem com um assistente virtual devem ser informadas de que se trata de um sistema automatizado.",
        "As demonstrações deste site são simulações e estão identificadas como tal.",
      ],
    },
    {
      id: "provedores",
      title: "Provedores externos",
      clauses: ["Projetos podem utilizar modelos e APIs de terceiros, sujeitos a termos, preços, limites e mudanças definidos por esses fornecedores. Os provedores previstos são informados na proposta ou no contrato."],
    },
    {
      id: "informacoes",
      title: "Tratamento das informações",
      clauses: ["O contrato define quais informações serão processadas, onde, por quanto tempo e com quais fornecedores, inclusive quanto ao uso, ou não, para treinamento de modelos."],
    },
    {
      id: "responsabilidades",
      title: "Responsabilidades",
      clauses: [
        "A JVR responde pelo serviço contratado nos limites do contrato e da lei. O cliente responde pelos dados que fornece, pela revisão sob sua atribuição e pela forma como utiliza os resultados.",
        "Esta cláusula não afasta responsabilidades legais nem direitos de titulares de dados e consumidores.",
      ],
    },
    {
      id: "alcance",
      title: "Alcance deste documento",
      clauses: ["Este documento apresenta diretrizes gerais. Ele não substitui o contrato nem a avaliação de risco de cada solução, e será revisto conforme a tecnologia e a legislação evoluírem."],
    },
  ],
}
