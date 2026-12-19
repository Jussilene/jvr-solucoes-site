export type ControlState = "Em prática neste site" | "Definido em cada contrato" | "Planejado"

export type TrustTopic = { id: string; title: string; text: string; controls: { text: string; state: ControlState }[] }

/** Só marque "Em prática neste site" o que puder ser verificado no código ou na hospedagem. */
export const trustTopics: TrustTopic[] = [
  {
    id: "seguranca",
    title: "Segurança da informação",
    text: "Proteções aplicadas ao site e critérios considerados no desenho de cada solução.",
    controls: [
      { text: "Endereço oficial disponível por conexão HTTPS", state: "Em prática neste site" },
      { text: "Política que restringe a origem de scripts, estilos e conexões", state: "Em prática neste site" },
      { text: "Cabeçalhos adicionais de proteção na camada de hospedagem", state: "Planejado" },
    ],
  },
  {
    id: "privacidade",
    title: "Privacidade e proteção de dados",
    text: "Pelo formulário, recebemos apenas o que você decide enviar para que possamos responder.",
    controls: [
      { text: "Sem cookies, rastreadores ou ferramentas de análise de audiência próprios", state: "Em prática neste site" },
      { text: "Formulário com campos opcionais identificados", state: "Em prática neste site" },
      { text: "Papéis e instruções para tratar dados pessoais do cliente", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "desenvolvimento",
    title: "Desenvolvimento seguro",
    text: "A segurança acompanha o código desde o início, e não apenas a entrega.",
    controls: [
      { text: "Verificação estática e checagem de tipos no código", state: "Em prática neste site" },
      { text: "Análise das dependências em busca de falhas conhecidas", state: "Em prática neste site" },
      { text: "Requisitos de segurança e critérios de teste da solução", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "acesso",
    title: "Controle de acesso",
    text: "Cada pessoa acessa o que a sua função exige.",
    controls: [
      { text: "Perfis, permissões e forma de autenticação", state: "Definido em cada contrato" },
      { text: "Entrega e revogação de acessos concedidos à JVR", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "confidencialidade",
    title: "Confidencialidade",
    text: "Informações do cliente são usadas para a finalidade combinada.",
    controls: [
      { text: "Demonstrações públicas somente com dados fictícios", state: "Em prática neste site" },
      { text: "Cláusulas de sigilo ou acordo específico", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "ia",
    title: "Uso responsável de IA",
    text: "Modelos de IA podem errar. Por isso, limites e revisão humana fazem parte do projeto.",
    controls: [
      { text: "Simulações identificadas, sem processamento real por IA", state: "Em prática neste site" },
      { text: "Pontos de validação humana e fornecedores de IA utilizados", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "vulnerabilidades",
    title: "Gestão de vulnerabilidades",
    text: "Relatos responsáveis ajudam a manter o ambiente seguro.",
    controls: [
      { text: "Orientações públicas para comunicar uma vulnerabilidade", state: "Em prática neste site" },
      { text: "Canal exclusivo para assuntos de segurança", state: "Planejado" },
    ],
  },
  {
    id: "continuidade",
    title: "Continuidade operacional",
    text: "Cópias de segurança, recuperação e suporte dependem da criticidade de cada solução.",
    controls: [
      { text: "Código deste site com histórico de versões", state: "Em prática neste site" },
      { text: "Cópias de segurança, recuperação e níveis de serviço", state: "Definido em cada contrato" },
    ],
  },
  {
    id: "incidentes",
    title: "Comunicação de incidentes",
    text: "Incidentes com dados pessoais são avaliados conforme a LGPD, inclusive quanto à comunicação aos titulares e à ANPD.",
    controls: [
      { text: "Contatos, prazos e responsabilidades de comunicação", state: "Definido em cada contrato" },
      { text: "Procedimento interno formal de resposta a incidentes", state: "Planejado" },
    ],
  },
]
