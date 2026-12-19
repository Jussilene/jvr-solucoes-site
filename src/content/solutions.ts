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
  /** Aparece na abertura 3D da página inicial. Mantenha três por grupo para não mudar o enquadramento. */
  opening?: boolean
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
    name: "Sistemas sob medida",
    group: "software",
    opening: true,
    need: "Sistemas personalizados",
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
    opening: true,
    need: "Integrações",
    summary: "Conexão entre plataformas, sistemas legados, bancos e serviços externos.",
    headline: "Seus sistemas trabalhando em conjunto",
    intro: "Conectamos as ferramentas que a empresa já usa para que a mesma informação não precise ser digitada duas vezes.",
    scope: ["APIs", "Webhooks", "CRMs", "ERPs", "Bancos de dados", "Sistemas legados"],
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
    name: "Dashboards e Business Intelligence",
    group: "software",
    opening: true,
    need: "Dashboards",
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
    slug: "analise-de-dados-e-auditoria",
    name: "Análise de dados e auditoria assistida",
    group: "software",
    need: "Análise de dados",
    summary: "Cruzamento de informações e documentos para localizar divergências e apoiar decisões.",
    headline: "Divergências à vista, decisão com as pessoas",
    intro: "Tratamos e comparamos grandes volumes de dados e documentos para apontar o que merece atenção. A tecnologia apoia o trabalho técnico e não substitui auditoria profissional, contábil ou jurídica quando ela depende de habilitação específica.",
    scope: ["Conciliação de informações", "Análise documental", "Tratamento de dados", "Identificação de divergências"],
    benefits: ["Volume maior de itens comparados", "Critérios aplicados de forma uniforme", "Registro do que foi apontado"],
    applications: [
      { title: "Conciliação de bases", text: "Duas fontes comparadas item a item, com as diferenças separadas." },
      { title: "Conferência documental", text: "Campos de documentos confrontados com cadastros e pedidos." },
      { title: "Preparação de dados", text: "Arquivos de origens diferentes padronizados para análise." },
    ],
    flow: { from: ["Documentos", "Planilhas", "Sistemas"], core: "Análise", to: ["Conferidos", "Divergências", "Revisão humana"] },
  },
  {
    slug: "inteligencia-artificial",
    name: "Inteligência artificial",
    group: "ia",
    opening: true,
    need: "Agentes de IA",
    summary: "Modelos de linguagem e análise de documentos aplicados aos processos da empresa.",
    headline: "Inteligência artificial com função definida",
    intro: "Aplicamos IA onde ela resolve uma tarefa concreta: entender um documento, classificar uma informação, responder uma dúvida ou apoiar uma análise.",
    scope: ["Análise de documentos", "Classificação de informações", "Modelos de linguagem", "IA generativa", "Busca em bases internas"],
    benefits: ["Leitura de grandes volumes", "Respostas apoiadas no contexto da empresa", "Revisão humana nos pontos críticos"],
    applications: [
      { title: "Leitura de documentos", text: "Notas, contratos e extratos transformados em dados estruturados." },
      { title: "Assistente interno", text: "Consulta a procedimentos e documentos em linguagem natural." },
      { title: "Triagem de solicitações", text: "Mensagens classificadas por assunto e prioridade antes do atendimento." },
    ],
    flow: { from: ["Documentos", "Mensagens", "Bases internas"], core: "IA", to: ["Dados prontos", "Respostas", "Revisão humana"] },
  },
  {
    slug: "agentes-de-ia",
    name: "Agentes de IA",
    group: "ia",
    need: "Agentes de IA",
    summary: "Agentes que executam etapas de um processo, com limites definidos e aprovação humana.",
    headline: "Agentes que trabalham dentro das suas regras",
    intro: "Um agente recebe um objetivo, consulta os sistemas autorizados e executa as etapas previstas. Definimos o que ele pode fazer sozinho e o que precisa passar por uma pessoa.",
    scope: ["Agentes autônomos", "Agentes assistidos", "Consulta a sistemas", "Fluxos com aprovação"],
    benefits: ["Etapas executadas em sequência", "Limites de atuação definidos", "Ações registradas para consulta"],
    applications: [
      { title: "Atendimento interno", text: "O agente consulta procedimentos e prepara a resposta para a equipe." },
      { title: "Apoio comercial", text: "Informações do contato reunidas e próximo passo sugerido." },
      { title: "Rotina administrativa", text: "Solicitações classificadas, encaminhadas e acompanhadas." },
    ],
    flow: { from: ["Objetivo", "Regras", "Sistemas"], core: "Agente", to: ["Ação", "Aprovação", "Registro"] },
  },
  {
    slug: "automacao-de-processos",
    name: "Automação de processos",
    group: "ia",
    opening: true,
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
    slug: "bots-inteligentes",
    name: "Bots inteligentes",
    group: "ia",
    need: "Bots",
    summary: "Chatbots e assistentes virtuais conectados aos sistemas da empresa.",
    headline: "Atendimento que entende e encaminha",
    intro: "Desenvolvemos bots que respondem dúvidas, coletam informações e passam a conversa para uma pessoa quando necessário. O usuário sabe que está falando com um sistema.",
    scope: ["Chatbots", "Assistentes virtuais", "Bots operacionais", "Automação de atendimento"],
    benefits: ["Respostas fora do horário comercial", "Informações coletadas em um padrão", "Equipe dedicada aos casos complexos"],
    applications: [
      { title: "Primeiro atendimento", text: "Dúvidas frequentes respondidas e contato direcionado à área certa." },
      { title: "Consulta de status", text: "Situação de um pedido ou solicitação obtida no sistema." },
      { title: "Agendamento", text: "Horários consultados e confirmação registrada." },
    ],
    flow: { from: ["Mensagem", "Base de respostas", "Sistema"], core: "Bot", to: ["Resposta", "Registro", "Atendente"] },
  },
  {
    slug: "extensoes-de-navegador",
    name: "Extensões de navegador",
    group: "ia",
    opening: true,
    need: "Extensões",
    summary: "Extensões para Chrome que conectam plataformas e simplificam o trabalho feito no navegador.",
    headline: "Produtividade dentro das ferramentas que você já usa",
    intro: "Criamos extensões para Chrome que atuam nas telas da rotina, reduzem passos repetidos e respeitam as regras de uso de cada plataforma.",
    scope: ["Extensões para Chrome", "Conexão entre plataformas", "Preenchimento assistido", "Atalhos operacionais"],
    benefits: ["Sem trocar de sistema", "Menos cliques por tarefa", "A pessoa acompanha a execução"],
    applications: [
      { title: "Preenchimento assistido", text: "Campos completados a partir de um documento ou planilha." },
      { title: "Coleta organizada", text: "Informações de uma tela levadas para o formato certo." },
      { title: "Atalhos da equipe", text: "Ações frequentes reunidas em um painel ao lado da página." },
    ],
    flow: { from: ["Navegador", "Planilha", "Sistema web"], core: "Extensão", to: ["Campos prontos", "Dados coletados", "Registro"] },
  },
  {
    slug: "planilhas-inteligentes",
    name: "Planilhas inteligentes",
    group: "ia",
    need: "Planilhas inteligentes",
    summary: "Google Sheets e Apps Script para automatizar cálculos, relatórios e integrações.",
    headline: "A planilha que você conhece, com menos trabalho manual",
    intro: "Nem todo problema pede um sistema novo. Organizamos e automatizamos planilhas para reduzir digitação, padronizar dados e conectar informações externas.",
    scope: ["Google Sheets", "Apps Script", "Processamento de dados", "Relatórios recorrentes", "Integração com sistemas"],
    benefits: ["Menos digitação e cópia", "Dados em formato padronizado", "Adoção simples para a equipe"],
    applications: [
      { title: "Relatório recorrente", text: "Dados consolidados e enviados na frequência combinada." },
      { title: "Importação automática", text: "Informações externas recebidas na aba e no formato corretos." },
      { title: "Controle operacional", text: "Prazos, responsáveis e alertas reunidos em uma planilha." },
    ],
    flow: { from: ["Arquivos", "Formulários", "Sistemas"], core: "Planilha", to: ["Cálculos", "Relatórios", "Alertas"] },
  },
  {
    slug: "mvps-e-produtos-digitais",
    name: "MVPs e produtos digitais",
    group: "inovacao",
    opening: true,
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
    name: "Desenvolvimento de sites",
    group: "inovacao",
    opening: true,
    need: "Sites",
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
    name: "Consultoria tecnológica",
    group: "inovacao",
    opening: true,
    need: "Consultoria",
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
  { name: "Contabilidade e fiscal", text: "Captura de notas, conferência de documentos e relatórios recorrentes." },
  { name: "Financeiro", text: "Conciliação, controle de vencimentos e análise de custos." },
  { name: "Comércio", text: "Pedidos, estoque e vendas em uma mesma visão." },
  { name: "Indústria", text: "Indicadores de produção, registros digitais e integração entre áreas." },
  { name: "Serviços", text: "Propostas, contratos e prazos acompanhados em um portal." },
  { name: "Saúde", text: "Agendamentos, documentos administrativos e comunicação com pacientes." },
  { name: "Educação", text: "Portais, plataformas de conteúdo e gestão de solicitações." },
  { name: "Atendimento ao cliente", text: "Assistentes virtuais, triagem de mensagens e histórico." },
  { name: "Departamento administrativo", text: "Aprovações, cadastros e rotinas com menos digitação." },
  { name: "Logística", text: "Entregas, ocorrências e documentos de transporte." },
  { name: "Startups", text: "MVPs, protótipos e primeiras integrações." },
  { name: "Empresas de tecnologia", text: "Reforço de desenvolvimento, integrações e ferramentas internas." },
]
