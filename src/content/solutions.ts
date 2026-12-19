import type { Need } from "./needs.ts"

/** Barra do símbolo em 3D que representa o grupo da solução. */
export type Group = "software" | "ia" | "inovacao"

export const groups: { id: Group; stage: number; title: string; text: string }[] = [
  { id: "software", stage: 1, title: "Software", text: "Sistemas, integrações e dados construídos sobre a forma como a sua empresa trabalha." },
  { id: "ia", stage: 2, title: "Automação e IA", text: "Tecnologia que lê, compara, classifica e executa, com pessoas no controle das decisões." },
  { id: "inovacao", stage: 3, title: "Inovação digital", text: "Novos produtos e experiências, da viabilidade à primeira versão em uso." },
]

export type Solution = {
  slug: string
  name: string
  group: Group
  need: Need
  summary: string
  headline: string
  intro: string
  scope: string[]
  benefits: string[]
  applications: { title: string; text: string }[]
  /** Como a informação percorre a solução. */
  flow: { from: string[]; core: string; to: string[] }
}

export const solutions: Solution[] = [
  {
    slug: "engenharia-de-software",
    name: "Engenharia de software",
    group: "software",
    need: "Sistema personalizado",
    summary: "Sistemas, plataformas e ferramentas internas desenhados para o seu processo.",
    headline: "Software construído em torno do seu processo",
    intro: "Quando o sistema pronto obriga a empresa a trabalhar de um jeito que não é o dela, projetamos um que acompanha a operação real.",
    scope: ["Sistemas personalizados", "Plataformas", "ERPs", "CRMs", "Portais", "Ferramentas internas"],
    benefits: ["Regras do negócio dentro do sistema", "Informação em um único lugar", "Base preparada para novos módulos"],
    applications: [
      { title: "Gestão de pedidos e contratos", text: "Cadastro, aprovação e acompanhamento em um fluxo único." },
      { title: "Portal do cliente", text: "Documentos, solicitações e histórico acessíveis a quem precisa." },
      { title: "Ferramenta interna", text: "Uma tela simples no lugar da planilha que todos editam." },
    ],
    flow: { from: ["Equipe", "Clientes", "Regras do negócio"], core: "Sistema", to: ["Operação", "Histórico", "Indicadores"] },
  },
  {
    slug: "integracoes-e-apis",
    name: "Integrações e APIs",
    group: "software",
    need: "Integração",
    summary: "Conexão entre plataformas, sistemas legados, bancos e serviços externos.",
    headline: "Seus sistemas trabalhando em conjunto",
    intro: "Conectamos as ferramentas que a empresa já usa para que a mesma informação não precise ser digitada duas vezes.",
    scope: ["Plataformas", "Sistemas legados", "CRMs", "ERPs", "Bancos", "Serviços externos"],
    benefits: ["Dados consistentes entre áreas", "Menos digitação repetida", "Sistemas atuais aproveitados"],
    applications: [
      { title: "ERP e CRM conectados", text: "A venda fechada chega ao faturamento com os dados completos." },
      { title: "Dados bancários", text: "Movimentações recebidas no formato que o financeiro utiliza." },
      { title: "Sistema legado", text: "Uma camada de acesso que prolonga a utilidade do que já funciona." },
    ],
    flow: { from: ["ERP", "CRM", "Banco"], core: "API", to: ["Portal", "Financeiro", "Relatórios"] },
  },
  {
    slug: "dados-e-business-intelligence",
    name: "Dados e Business Intelligence",
    group: "software",
    need: "Dashboard",
    summary: "Dashboards e indicadores que mostram a situação da empresa com clareza.",
    headline: "Indicadores que ajudam a decidir",
    intro: "Organizamos dados espalhados e os transformamos em painéis que respondem às perguntas que a gestão faz todos os dias.",
    scope: ["Dashboards", "Indicadores", "Análise de dados", "Monitoramento", "Apoio à decisão"],
    benefits: ["Uma versão única dos números", "Acompanhamento contínuo", "Desvios percebidos mais cedo"],
    applications: [
      { title: "Painel financeiro", text: "Receitas, despesas e vencimentos reunidos em uma visão." },
      { title: "Acompanhamento de operação", text: "Volume, prazos e pendências por equipe ou unidade." },
      { title: "Análise de custos", text: "Comparação entre períodos para localizar variações relevantes." },
    ],
    flow: { from: ["Planilhas", "Sistemas", "Bancos de dados"], core: "Dados", to: ["Dashboard", "Alertas", "Relatórios"] },
  },
  {
    slug: "inteligencia-artificial",
    name: "Inteligência artificial aplicada",
    group: "ia",
    need: "Inteligência artificial",
    summary: "Agentes, assistentes e análise de documentos integrados aos processos da empresa.",
    headline: "Inteligência artificial com função definida",
    intro: "Aplicamos IA onde ela resolve uma tarefa concreta: entender um documento, classificar uma informação, responder uma dúvida ou apoiar uma análise.",
    scope: ["Agentes de IA", "Assistentes virtuais", "Análise de documentos", "Classificação de informações", "IA generativa", "IA em processos"],
    benefits: ["Leitura de grandes volumes", "Respostas apoiadas no contexto da empresa", "Revisão humana nos pontos críticos"],
    applications: [
      { title: "Leitura de documentos", text: "Notas, contratos e extratos transformados em dados estruturados." },
      { title: "Assistente interno", text: "Consulta a procedimentos e documentos em linguagem natural." },
      { title: "Triagem de solicitações", text: "Mensagens classificadas por assunto e prioridade antes do atendimento." },
    ],
    flow: { from: ["Documentos", "Mensagens", "Bases internas"], core: "IA", to: ["Dados prontos", "Respostas", "Revisão humana"] },
  },
  {
    slug: "automacao-de-processos",
    name: "Automação de processos",
    group: "ia",
    need: "Automação",
    summary: "Tarefas repetitivas, conferências e relatórios executados com menos intervenção manual.",
    headline: "O trabalho repetitivo por conta do sistema",
    intro: "Mapeamos a rotina, separamos o que é decisão do que é repetição e automatizamos a segunda parte.",
    scope: ["Tarefas repetitivas", "Fluxos operacionais", "Conferências", "Relatórios", "Redução de retrabalho"],
    benefits: ["Menos retrabalho", "Conferência padronizada", "Equipe dedicada à análise"],
    applications: [
      { title: "Conciliação bancária", text: "Extrato e lançamentos comparados, com as divergências destacadas." },
      { title: "Conferência de fornecedores", text: "Notas, boletos e pagamentos cruzados antes do vencimento." },
      { title: "Relatórios recorrentes", text: "Consolidação e envio no formato que a gestão já conhece." },
    ],
    flow: { from: ["Extratos", "Notas", "Planilhas"], core: "Automação", to: ["Conferência", "Pendências", "Relatório"] },
  },
  {
    slug: "extensoes-e-bots",
    name: "Extensões e bots",
    group: "ia",
    need: "Extensão ou bot",
    summary: "Extensões de navegador e robôs que aceleram o uso dos sistemas do dia a dia.",
    headline: "Produtividade dentro das ferramentas que você já usa",
    intro: "Criamos extensões e robôs operacionais que atuam nas telas e nos sistemas da rotina, respeitando as regras de uso de cada plataforma.",
    scope: ["Extensões de navegador", "Robôs operacionais", "Produtividade", "Automação assistida"],
    benefits: ["Sem trocar de sistema", "Menos cliques por tarefa", "A pessoa acompanha a execução"],
    applications: [
      { title: "Preenchimento assistido", text: "Campos completados a partir de um documento ou planilha." },
      { title: "Coleta organizada", text: "Informações de uma tela levadas para o formato certo." },
      { title: "Rotina programada", text: "Tarefas operacionais executadas em horário definido." },
    ],
    flow: { from: ["Navegador", "Planilha", "Sistema web"], core: "Extensão", to: ["Campos prontos", "Dados coletados", "Registro"] },
  },
  {
    slug: "mvps-e-produtos-digitais",
    name: "MVPs e produtos digitais",
    group: "inovacao",
    need: "MVP",
    summary: "Do planejamento à primeira versão funcional, pronta para ser usada e avaliada.",
    headline: "Da ideia ao primeiro produto em funcionamento",
    intro: "Um MVP é a primeira versão funcional de um produto, com o essencial para ser usado de verdade. Ele permite avaliar a ideia antes de ampliar o investimento.",
    scope: ["Planejamento", "Prototipação", "Desenvolvimento", "Validação"],
    benefits: ["Investimento em etapas", "Aprendizado com uso real", "Base para evoluir o produto"],
    applications: [
      { title: "Nova plataforma", text: "O percurso principal do usuário funcionando de ponta a ponta." },
      { title: "Demonstração para sócios", text: "Um produto navegável no lugar de uma apresentação." },
      { title: "Ferramenta que vira produto", text: "Uma solução interna preparada para outros clientes." },
    ],
    flow: { from: ["Ideia", "Público", "Hipóteses"], core: "MVP", to: ["Uso real", "Aprendizado", "Nova versão"] },
  },
  {
    slug: "sites-e-experiencias-digitais",
    name: "Sites e experiências digitais",
    group: "inovacao",
    need: "Site ou plataforma",
    summary: "Sites institucionais, landing pages, portais e plataformas web com identidade própria.",
    headline: "Presença digital à altura da empresa",
    intro: "Projetamos e desenvolvemos experiências com identidade própria, conteúdo claro e bom desempenho em qualquer tela.",
    scope: ["Sites institucionais", "Landing pages", "Portais", "Plataformas web"],
    benefits: ["Desenho feito a partir da marca", "Páginas rápidas e responsivas", "Conteúdo organizado para quem chega"],
    applications: [
      { title: "Site institucional", text: "A empresa apresentada com a seriedade que ela tem." },
      { title: "Página de lançamento", text: "Um produto ou serviço explicado em um único percurso." },
      { title: "Portal de conteúdo", text: "Informações atualizadas e fáceis de encontrar." },
    ],
    flow: { from: ["Marca", "Conteúdo", "Público"], core: "Web", to: ["Site", "Formulários", "Integrações"] },
  },
  {
    slug: "consultoria-e-diagnostico",
    name: "Consultoria e diagnóstico tecnológico",
    group: "inovacao",
    need: "Ainda não sei qual solução preciso",
    summary: "Mapeamento de processos, gargalos e viabilidade antes de decidir o que construir.",
    headline: "Clareza antes do investimento",
    intro: "Você traz o problema. Nós estudamos o processo, comparamos alternativas e indicamos um caminho técnico, inclusive quando a melhor resposta não é desenvolver algo novo.",
    scope: ["Mapeamento de processos", "Identificação de gargalos", "Viabilidade técnica", "Estratégia de tecnologia"],
    benefits: ["Prioridades definidas", "Riscos conhecidos desde o início", "Escopo fundamentado"],
    applications: [
      { title: "Diagnóstico de processo", text: "Onde o trabalho perde tempo, precisão ou informação." },
      { title: "Avaliação de alternativas", text: "Desenvolver, integrar ou contratar uma ferramenta pronta." },
      { title: "Plano de evolução", text: "Uma sequência de etapas compatível com a realidade da empresa." },
    ],
    flow: { from: ["Processos", "Sistemas atuais", "Objetivos"], core: "Diagnóstico", to: ["Prioridades", "Viabilidade", "Plano"] },
  },
]

/** Possibilidades de aplicação. Não representam clientes. */
export const segments = [
  { name: "Contabilidade e fiscal", text: "Captura e organização de notas, conferência de documentos e relatórios recorrentes." },
  { name: "Financeiro", text: "Conciliação bancária, controle de vencimentos e análise de custos." },
  { name: "Comércio e varejo", text: "Pedidos, estoque e vendas reunidos em uma mesma visão." },
  { name: "Atendimento e relacionamento com clientes", text: "Assistentes virtuais, triagem de mensagens e histórico do cliente." },
  { name: "Serviços profissionais", text: "Propostas, contratos e prazos acompanhados em um portal." },
  { name: "Operações administrativas", text: "Aprovações, cadastros e rotinas internas com menos digitação." },
  { name: "Logística", text: "Acompanhamento de entregas, ocorrências e documentos de transporte." },
  { name: "Educação", text: "Portais, plataformas de conteúdo e gestão de solicitações." },
  { name: "Startups", text: "MVPs, protótipos e primeiras integrações de um novo produto." },
  { name: "Indústria", text: "Indicadores de produção, registros digitais e integração entre áreas." },
]
