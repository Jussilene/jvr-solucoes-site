import type { LegalDoc } from "./types"

/** Só descreva como existente o que puder ser verificado no código ou na hospedagem. */
export const seguranca: LegalDoc = {
  title: "Segurança da Informação",
  intro: "As medidas adotadas neste site e os critérios que consideramos nos projetos.",
  version: "1.0",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "compromisso",
      title: "Compromisso",
      clauses: [
        "A JVR busca proteger informações com medidas proporcionais ao risco, ao tipo de dado e à finalidade de cada ambiente.",
        "Nenhum sistema é totalmente livre de falhas. Esta página não representa certificação nem garantia de segurança absoluta.",
      ],
    },
    {
      id: "site",
      title: "Medidas em prática neste site",
      clauses: [
        {
          text: "No código e na configuração atuais:",
          items: [
            "endereço oficial disponível por HTTPS;",
            "política de conteúdo que limita a origem de scripts, estilos, imagens e conexões;",
            "ausência de cookies, rastreadores e área de login;",
            "validação dos campos e barreiras simples contra envios automáticos no formulário;",
            "registro de erros sem os dados digitados;",
            "demonstrações sem envio de arquivos e somente com dados fictícios;",
            "checagem de tipos, verificação estática e análise de dependências durante o desenvolvimento.",
          ],
        },
      ],
    },
    {
      id: "limites",
      title: "Limites da hospedagem",
      clauses: ["O site usa uma hospedagem estática que não permite configurar todos os cabeçalhos de segurança. Proteções adicionais nessa camada estão planejadas e indicadas na Central de Confiança."],
    },
    {
      id: "projetos",
      title: "Critérios para os projetos",
      clauses: [
        {
          text: "Conforme o risco e o escopo contratado, são avaliados:",
          items: ["perfis de acesso e autenticação;", "proteção de credenciais;", "registro de ações relevantes;", "cópias de segurança e recuperação;", "permissões mínimas em integrações;", "testes e correção de vulnerabilidades."],
        },
        "Os controles de cada solução são definidos em proposta e contrato.",
      ],
    },
    {
      id: "usuario",
      title: "Como você pode ajudar",
      clauses: ["Confira se o endereço é www.jvrsolucoes.com.br antes de enviar informações. A JVR não pede senhas ou credenciais pelo formulário deste site."],
    },
    {
      id: "comunicacao",
      title: "Comunicação de problemas",
      clauses: ["Possíveis falhas podem ser informadas conforme a página de Comunicação de Vulnerabilidades, pelo e-mail jvr.solucoes8@gmail.com."],
    },
  ],
}
