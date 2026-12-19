export type ProductStatus = "Disponível" | "Em desenvolvimento" | "Demonstração" | "Em breve"

export type Product = {
  slug: string
  name: string
  category: string
  status: ProductStatus
  description: string
  problem: string
  features: string[]
  benefits: string[]
  /** Campos opcionais: preencha somente com dados confirmados. Vazios, não aparecem na página. */
  technologies?: string[]
  logo?: string
  screenshots?: { src: string; alt: string }[]
  officialUrl?: string
  demoUrl?: string
  /** Demonstração do JVR Labs que ilustra o produto. */
  lab?: string
}

/** A situação de cada produto precisa ser confirmada pela JVR antes de passar para "Disponível". */
export const products: Product[] = [
  {
    slug: "conciliador-bancario",
    name: "IA Conciliador Bancário",
    category: "Inteligência artificial",
    status: "Demonstração",
    description: "Automatize a conciliação bancária com IA. Compare extratos, identifique divergências e reconcilie lançamentos.",
    problem: "Conferir extrato e lançamentos linha por linha consome horas, e uma diferença pequena pode passar despercebida.",
    features: ["Conciliação automática de extratos", "Identificação de divergências", "Relatórios detalhados", "Integração com sistemas contábeis"],
    benefits: ["Conferência padronizada", "Divergências visíveis", "Equipe focada na análise"],
    lab: "conciliacao",
  },
  {
    slug: "conciliacao-de-fornecedores",
    name: "IA Conciliação de Fornecedores",
    category: "Inteligência artificial",
    status: "Demonstração",
    description: "Gerencie e concilie pagamentos a fornecedores com precisão. A IA cruza dados de notas, boletos e pagamentos automaticamente.",
    problem: "Notas, boletos e comprovantes chegam por caminhos diferentes, e o cruzamento manual atrasa o pagamento ou deixa passar inconsistências.",
    features: ["Cruzamento automático de dados", "Controle de pagamentos e vencimentos", "Alertas de inconsistências", "Dashboard de fornecedores"],
    benefits: ["Vencimentos sob controle", "Inconsistências apontadas antes do pagamento", "Histórico por fornecedor"],
    lab: "fornecedores",
  },
  {
    slug: "captura-de-notas-de-servico",
    name: "MVP Captura de Notas Fiscais de Serviços",
    category: "MVP e automação",
    status: "Demonstração",
    description: "Capture, organize e gerencie NFS-e recebidas, emitidas e canceladas, de forma automática e organizada em pastas.",
    problem: "Baixar e separar notas de serviço uma a uma é repetitivo e dificulta a organização por período e por tipo.",
    features: ["Captura automática de NFS-e", "Separação entre recebidas, emitidas e canceladas", "Organização em pastas inteligentes", "Exportação e relatórios"],
    benefits: ["Documentos fáceis de localizar", "Separação consistente", "Menos tarefas manuais"],
    lab: "notas",
  },
  {
    slug: "analise-de-custos",
    name: "IA Análise de Mercado e Redução de Custos",
    category: "Inteligência artificial",
    status: "Demonstração",
    description: "Análise inteligente de balancetes empresariais com sugestões estratégicas de melhorias operacionais e redução de custos.",
    problem: "O balancete mostra os números, mas nem sempre deixa claro onde os custos mudaram e o que merece atenção primeiro.",
    features: ["Análise de balancetes com IA", "Sugestões de redução de custos", "Insights de mercado personalizados", "Relatórios estratégicos"],
    benefits: ["Variações relevantes em destaque", "Ponto de partida para a decisão", "Comparação entre períodos"],
    lab: "custos",
  },
]

/** Seções da página e do menu. Uma situação só aparece quando existe produto nela. */
export const productSections = [
  { id: "disponiveis", status: ["Disponível"], title: "Soluções disponíveis", text: "Produtos que já podem ser contratados." },
  { id: "em-desenvolvimento", status: ["Em desenvolvimento", "Em breve"], title: "Produtos em desenvolvimento", text: "Soluções em construção pela JVR." },
  { id: "demonstracoes", status: ["Demonstração"], title: "Demonstrações disponíveis", text: "Conheça a proposta de cada solução e experimente uma simulação com dados fictícios." },
]
  .map((section) => ({ ...section, items: products.filter((p) => section.status.includes(p.status)) }))
  .filter((section) => section.items.length > 0)
