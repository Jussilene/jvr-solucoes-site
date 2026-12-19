export const projectCategories = [
  "Inteligência artificial",
  "Automação",
  "Integrações",
  "Sistemas",
  "Business Intelligence",
  "Extensões",
  "MVPs",
  "Experiências digitais",
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  slug: string
  name: string
  kind: string
  summary: string
  categories: ProjectCategory[]
  context: string
  challenge: string
  solution: string
  flow: string[]
  benefits: string[]
  technologies: string[]
  /** Somente resultados comprovados. */
  results?: string[]
  image?: string
  url?: string
  /** Projetos que citam outra empresa só são exibidos com autorização. */
  published: boolean
}

const allProjects: Project[] = [
  {
    slug: "fluxonf",
    name: "FluxoNF",
    kind: "Landing page de produto",
    summary: "Apresentação de uma solução de captura de NFS-e para contadores.",
    categories: ["Automação", "Experiências digitais"],
    context: "O FluxoNF é voltado à captura de notas fiscais de serviço emitidas, recebidas e canceladas, com organização por período e por pastas.",
    challenge: "Explicar um processo fiscal técnico com clareza para quem convive com ele, e conduzir o visitante até o próximo passo.",
    solution: "Uma página única, com a proposta logo na abertura, os recursos em linguagem direta e um espaço para apresentação e contato.",
    flow: ["Proposta", "Recursos", "Apresentação", "Contato"],
    benefits: ["Mensagem apresentada na primeira tela", "Recursos fáceis de comparar", "Percurso curto até o contato"],
    technologies: ["Aplicação web", "Layout responsivo"],
    image: "/projects/fluxonf-landing.webp",
    url: "https://jussilene.github.io/fluxonf-landing/",
    published: true,
  },
  {
    slug: "ia-fornecedores-pro",
    name: "IA Fornecedores PRO",
    kind: "Landing page de produto",
    summary: "Página responsiva sobre a conciliação automática de fornecedores com IA.",
    categories: ["Inteligência artificial", "Automação", "Experiências digitais"],
    context: "A IA Fornecedores PRO lê relatórios, cruza informações e entrega um resumo das divergências encontradas.",
    challenge: "Tornar concreto um problema que costuma ficar escondido na rotina do financeiro: a conferência manual de fornecedores.",
    solution: "Uma narrativa que parte da rotina da equipe, mostra como a conferência funciona e responde às dúvidas mais comuns.",
    flow: ["Problema", "Funcionamento", "Público", "Dúvidas"],
    benefits: ["Conteúdo organizado por dúvida", "Demonstração em vídeo", "Layout adaptado ao celular"],
    technologies: ["HTML", "CSS", "Layout responsivo"],
    image: "/projects/ia-fornecedores-landing-pro.webp",
    url: "https://jussilene.github.io/ia-fornecedores-landing-pro/",
    published: true,
  },
  {
    slug: "atendente-ia-restaurantes",
    name: "Atendente IA para Restaurantes",
    kind: "Landing page de produto",
    summary: "Apresentação de um agente de IA que atende pedidos pelo WhatsApp.",
    categories: ["Inteligência artificial", "Automação", "Experiências digitais"],
    context: "O agente apresentado na página recebe pedidos pelo WhatsApp, atualiza o cliente e registra tudo em uma planilha.",
    challenge: "Mostrar a donos de restaurante, sem termos técnicos, o que um agente de IA faz durante o atendimento.",
    solution: "Uma conversa simulada na abertura mostra o agente em ação. Em seguida, a página explica o registro dos pedidos e os relatórios.",
    flow: ["Conversa", "Benefícios", "Registro", "Contato"],
    benefits: ["O produto é apresentado pelo exemplo", "Linguagem próxima do público", "Contato direto pelo WhatsApp"],
    technologies: ["HTML", "Tailwind CSS", "Layout responsivo"],
    image: "/projects/landing-ia-restaurante.webp",
    url: "https://jussilene.github.io/landing-ia-restaurante/",
    published: true,
  },
  {
    slug: "fotoblog-cic",
    name: "Fotoblog CIC",
    kind: "Projeto de extensão universitária",
    summary: "Registro da Cidade Industrial de Curitiba com fotos, vídeos e mapa.",
    categories: ["Experiências digitais"],
    context: "Um registro visual do bairro, construído a partir de caminhadas, observações e conversas, alinhado ao ODS 10, de redução das desigualdades.",
    challenge: "Reunir conteúdo comunitário em um formato leve e simples de navegar, inclusive com pouca franquia de dados.",
    solution: "Um site com galeria, vídeo, mapa e avisos, em linguagem simples e com convite à participação dos moradores.",
    flow: ["Registro", "Galeria", "Mapa", "Participação"],
    benefits: ["Conteúdo leve", "Informações do território reunidas", "Espaço para a comunidade"],
    technologies: ["HTML", "CSS", "Mapa incorporado", "Vídeo incorporado"],
    image: "/projects/fotolog-cic.webp",
    url: "https://jussilene.github.io/fotolog-cic/",
    published: true,
  },
  {
    slug: "grundstein-bpo",
    name: "Grundstein BPO",
    kind: "Website institucional",
    summary: "Site institucional apresentando serviços de BPO financeiro com automação e IA.",
    categories: ["Experiências digitais"],
    context: "Apresentação de serviços de BPO financeiro com conciliação bancária, gestão de fornecedores e captura de notas.",
    challenge: "Comunicar uma operação financeira apoiada em IA com clareza e seriedade.",
    solution: "Site institucional com serviços, forma de trabalho e caminho direto para solicitar proposta.",
    flow: ["Serviços", "Diferenciais", "Proposta", "Contato"],
    benefits: ["Serviços organizados", "Layout responsivo"],
    technologies: ["HTML", "CSS", "Layout responsivo"],
    url: "https://jussilene.github.io/grundstein-bpo-site/",
    // Mude para true quando houver autorização da empresa citada.
    published: false,
  },
]

export const projects = allProjects.filter((p) => p.published)
