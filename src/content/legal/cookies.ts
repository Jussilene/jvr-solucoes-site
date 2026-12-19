import type { LegalDoc } from "./types"

export const cookies: LegalDoc = {
  title: "Política de Cookies",
  intro: "O código deste site não grava cookies. Esta página explica a situação atual e o que acontecerá se isso mudar.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "o-que-sao",
      title: "O que são cookies",
      clauses: ["Cookies são pequenos arquivos gravados no navegador para guardar informações entre uma página e outra. Tecnologias semelhantes, como o armazenamento local, podem ter a mesma função."],
    },
    {
      id: "categorias",
      title: "Categorias e situação atual",
      clauses: [
        {
          text: "No código deste site:",
          items: [
            "essenciais, necessários ao funcionamento: não são utilizados;",
            "de preferências, que guardam escolhas do visitante: não são utilizados;",
            "analíticos, que medem audiência: não são utilizados;",
            "de marketing, que acompanham o visitante para publicidade: não são utilizados.",
          ],
        },
      ],
    },
    {
      id: "detalhes",
      title: "Finalidades, duração e fornecedores",
      clauses: [
        "Como não há cookies definidos pelo site, não existem finalidades, prazos de duração ou fornecedores de cookies a informar.",
        "Links externos, como WhatsApp e páginas de projetos, levam a ambientes que podem utilizar cookies próprios, de acordo com as respectivas políticas.",
      ],
    },
    {
      id: "configuracao",
      title: "Configuração do navegador",
      clauses: ["Você pode consultar, bloquear e apagar cookies nas configurações de privacidade do seu navegador. O bloqueio não afeta o funcionamento deste site."],
    },
    {
      id: "mudancas",
      title: "Mudanças e revogação",
      clauses: [
        "Se cookies não essenciais forem adotados, eles ficarão desativados até a sua escolha, com opções de aceitar, recusar e mudar de ideia nesta página.",
        "Esta Política será atualizada antes do uso, com a finalidade, a duração e o fornecedor de cada cookie.",
      ],
    },
    {
      id: "contato",
      title: "Contato",
      clauses: ["Dúvidas sobre cookies podem ser enviadas para jvr.solucoes8@gmail.com."],
    },
  ],
}
