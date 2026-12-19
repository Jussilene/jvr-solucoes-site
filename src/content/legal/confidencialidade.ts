import type { LegalDoc } from "./types"

export const confidencialidade: LegalDoc = {
  title: "Confidencialidade e PI",
  intro: "Diretrizes para informações confidenciais, código-fonte e propriedade intelectual no relacionamento com a JVR.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "informacoes",
      title: "Informações confidenciais",
      clauses: [
        {
          text: "Conforme o contexto e o acordo entre as partes, podem ser confidenciais:",
          items: [
            "informações comerciais, financeiras e estratégicas;",
            "processos internos e documentos;",
            "credenciais e configurações de acesso;",
            "dados de clientes, fornecedores e colaboradores;",
            "segredos de negócio;",
            "código-fonte não publicado e documentação técnica.",
          ],
        },
        "Não se consideram confidenciais as informações públicas sem violação de dever, já conhecidas de forma legítima, obtidas de terceiro autorizado ou desenvolvidas de forma independente.",
      ],
    },
    {
      id: "antes-do-contrato",
      title: "Contato inicial",
      clauses: [
        "O primeiro contato deve conter apenas o necessário para entender o desafio. O formulário do site não é um canal para segredos de negócio, documentos ou credenciais.",
        "Se a avaliação exigir informações confidenciais, as partes podem assinar um acordo específico (NDA) antes do envio.",
      ],
    },
    {
      id: "cuidados",
      title: "Uso e proteção",
      clauses: [
        "Informações confidenciais devem ser utilizadas para a finalidade acordada e compartilhadas somente com quem precise conhecê-las e esteja sujeito a dever de sigilo.",
        "Credenciais devem ser individuais ou temporárias sempre que possível, enviadas por meio acordado e revogadas ao fim do uso.",
        "Nenhuma medida oferece proteção absoluta. Suspeitas de acesso indevido devem ser comunicadas à outra parte.",
      ],
    },
    {
      id: "excecoes",
      title: "Divulgação obrigatória",
      clauses: ["A divulgação pode ocorrer quando exigida por lei ou autoridade competente, limitada ao necessário e com aviso prévio à outra parte quando permitido."],
    },
    {
      id: "preexistente",
      title: "Propriedade intelectual preexistente",
      clauses: ["Marcas, conteúdos, sistemas, métodos e códigos existentes antes do projeto permanecem com os respectivos titulares. O uso no projeto não transfere a titularidade."],
    },
    {
      id: "codigo",
      title: "Código e componentes",
      clauses: [
        "A titularidade e a licença do código desenvolvido são definidas no contrato de cada projeto.",
        "Componentes reutilizáveis da JVR devem ser identificados quando isso for relevante para os direitos de uso do cliente.",
        "Bibliotecas de terceiros e de código aberto permanecem sujeitas às suas licenças.",
      ],
    },
    {
      id: "portfolio",
      title: "Portfólio e divulgação",
      clauses: [
        "Nome, marca, telas, resultados e depoimentos de clientes só devem ser divulgados com autorização.",
        "A autorização pode limitar o conteúdo, os canais e o período de uso. Quem autorizou pode solicitar a revisão da divulgação, conforme o que foi acordado.",
      ],
    },
    {
      id: "duracao",
      title: "Duração e devolução",
      clauses: ["O prazo do dever de sigilo e a forma de devolução ou eliminação dos materiais são definidos em contrato ou NDA, sem prejuízo da proteção legal de segredos de negócio e dados pessoais."],
    },
    {
      id: "acordos",
      title: "Acordos específicos",
      clauses: ["Este documento apresenta diretrizes gerais e não substitui contrato ou NDA. Havendo acordo específico, ele prevalece."],
    },
    {
      id: "contato",
      title: "Contato",
      clauses: ["Pedidos relacionados a confidencialidade, portfólio ou propriedade intelectual podem ser enviados para jvr.solucoes8@gmail.com."],
    },
  ],
}
