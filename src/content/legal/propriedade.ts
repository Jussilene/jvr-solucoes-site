import type { LegalDoc } from "./types"

export const propriedade: LegalDoc = {
  title: "Propriedade Intelectual",
  intro: "Diretrizes sobre titularidade, licenças, código-fonte e uso de marcas no relacionamento com a JVR.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "site",
      title: "Conteúdo deste site",
      clauses: [
        "Textos, projeto visual, ilustrações e o símbolo em 3D da JVR são protegidos pela legislação aplicável. A reprodução além dos limites legais depende de autorização.",
        "Bibliotecas e fontes de terceiros usadas no site seguem as próprias licenças.",
      ],
    },
    {
      id: "marcas",
      title: "Marcas",
      clauses: ["O nome e o logotipo da JVR não podem ser usados para sugerir parceria ou representação inexistente. Marcas de terceiros citadas no site pertencem aos seus titulares e não indicam parceria."],
    },
    {
      id: "preexistente",
      title: "Materiais anteriores ao projeto",
      clauses: ["Marcas, conteúdos, sistemas, métodos e códigos existentes antes da contratação permanecem com os respectivos titulares. O uso no projeto não transfere a titularidade."],
    },
    {
      id: "desenvolvido",
      title: "Código e materiais desenvolvidos",
      clauses: [
        "A titularidade, a licença de uso, a entrega do código-fonte e eventual cessão de direitos são definidas no contrato de cada projeto. Não há regra única para todos os casos.",
        "As regras aplicáveis incluem a Lei nº 9.609/1998, sobre programas de computador, e a Lei nº 9.610/1998, sobre direitos autorais.",
      ],
    },
    {
      id: "componentes",
      title: "Componentes reutilizáveis e de terceiros",
      clauses: [
        "Componentes genéricos da JVR podem ser usados no projeto com licença suficiente para o uso contratado, sem revelar informações de outros clientes.",
        "Bibliotecas de terceiros e de código aberto permanecem sujeitas às suas licenças.",
      ],
    },
    {
      id: "ia",
      title: "Conteúdo com apoio de IA",
      clauses: ["Quando houver uso de inteligência artificial na criação de código ou conteúdo, as condições do fornecedor e os direitos de terceiros devem ser considerados no projeto."],
    },
    {
      id: "comunicacao",
      title: "Comunicação de violação",
      clauses: ["Se você acredita que um conteúdo deste site viola os seus direitos, escreva para jvr.solucoes8@gmail.com com o endereço da página, a descrição da obra ou marca e a sua relação com ela."],
    },
  ],
}
