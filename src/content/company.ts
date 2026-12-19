export const about = [
  "A JVR Soluções Inteligentes é uma empresa brasileira de tecnologia dedicada ao desenvolvimento de soluções digitais personalizadas, inteligência artificial aplicada e automação empresarial.",
  "Nossa atuação conecta conhecimento técnico, compreensão de processos e visão de negócios para transformar desafios operacionais em soluções tecnológicas funcionais.",
]

export const headline = "Tecnologia inteligente para desafios reais."
export const promise = "Sua empresa apresenta o desafio. A JVR desenvolve a solução."
export const pitch =
  "Desenvolvemos soluções personalizadas em inteligência artificial, engenharia de software, automação e integração de sistemas para transformar desafios empresariais em oportunidades de crescimento."

export const purpose = "Tornar a tecnologia uma ferramenta estratégica para o crescimento, a eficiência e a inovação das empresas."
export const mission = "Desenvolver soluções tecnológicas inteligentes, seguras e personalizadas que simplifiquem processos, ampliem capacidades e contribuam para a evolução dos negócios."
export const vision = "Tornar-se referência em engenharia de software, inteligência artificial aplicada e inovação empresarial, construindo soluções relevantes, confiáveis e escaláveis."
export const commitment = "Compreender cada necessidade, propor soluções adequadas, estabelecer expectativas claras e desenvolver tecnologia com responsabilidade."

export const values = [
  "Ética e transparência",
  "Inovação contínua",
  "Segurança da informação",
  "Responsabilidade profissional",
  "Compromisso com o cliente",
  "Qualidade técnica",
  "Confidencialidade",
  "Respeito às pessoas e aos dados",
  "Evolução constante",
  "Tecnologia orientada a resultados",
]

export const strengths = [
  { title: "Soluções personalizadas", text: "O projeto parte do seu processo, e não de um modelo pronto." },
  { title: "Visão técnica e de negócio", text: "Cada decisão técnica responde a um objetivo da empresa." },
  { title: "IA aplicada a problemas reais", text: "Função definida, limites conhecidos e revisão humana onde ela importa." },
  { title: "Desenvolvimento orientado à necessidade", text: "Primeiro o problema fica claro. Depois vem a ferramenta." },
  { title: "Arquitetura modular e evolutiva", text: "A primeira entrega já considera as próximas." },
  { title: "Foco em automação e eficiência", text: "O que é repetição pode ficar com o sistema. A decisão fica com as pessoas." },
  { title: "Atendimento consultivo", text: "Explicamos alternativas, riscos e escolhas em linguagem clara." },
  { title: "Compromisso com qualidade e segurança", text: "Validação, acesso e dados entram na conversa desde o início." },
]

/** Etapas do trabalho e o que cada uma deixa definido. */
export const method = [
  { title: "Diagnóstico", text: "Compreendemos a necessidade e os problemas da empresa.", output: "Desafio e prioridades descritos" },
  { title: "Planejamento", text: "Levantamos requisitos, riscos, objetivos e escopo.", output: "Escopo e critérios combinados" },
  { title: "Arquitetura", text: "Escolhemos as tecnologias e estruturamos a solução.", output: "Desenho técnico da solução" },
  { title: "Desenvolvimento", text: "Implementamos funcionalidades e integrações.", output: "Partes funcionais para avaliar" },
  { title: "Validação", text: "Realizamos testes técnicos e validamos com o cliente.", output: "Ajustes e aceite conforme o escopo" },
  { title: "Implantação", text: "Disponibilizamos a solução conforme o escopo contratado.", output: "Solução disponível para uso" },
  { title: "Evolução", text: "Acompanhamos melhorias e novas necessidades, conforme contratação.", output: "Próximas melhorias definidas" },
]

/**
 * "inUse": confirmadas no código deste site. "other": em estudo ou adotadas conforme o projeto.
 * Mova um item para "inUse" quando houver uso comprovado. Nenhuma marca citada é parceira oficial.
 */
export const technologies = [
  { area: "Frontend", inUse: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite", "Three.js"], other: ["Next.js", "Vue.js"] },
  { area: "Backend", inUse: [], other: ["Node.js", "Express", "Python", "Go"] },
  { area: "Inteligência artificial", inUse: [], other: ["APIs de IA", "Agentes inteligentes", "LangChain", "LangGraph", "CrewAI"] },
  { area: "Automação", inUse: [], other: ["n8n", "Make", "Playwright", "Google Apps Script", "Webhooks"] },
  { area: "Bancos de dados", inUse: [], other: ["PostgreSQL", "MongoDB", "SQLite", "Prisma"] },
  { area: "Infraestrutura", inUse: ["Git", "GitHub", "GitHub Actions"], other: ["Docker", "AWS"] },
  { area: "Integrações", inUse: ["EmailJS"], other: ["Google Workspace", "Pipedrive", "CRMs", "ERPs", "APIs externas"] },
] satisfies { area: string; inUse: string[]; other: string[] }[]

/** Preencha com dados reais para exibir a seção de liderança na página Empresa. */
export const leadership: { name: string; role: string; bio: string; photo?: string }[] = []

export const faqs = [
  { q: "Preciso saber qual tecnologia contratar?", a: "Não. Basta descrever o problema. Nós avaliamos as alternativas e explicamos o caminho recomendado." },
  { q: "Como começa um projeto?", a: "Com uma conversa sobre como o trabalho é feito hoje. A partir dela, definimos o escopo e enviamos uma proposta." },
  { q: "Como são definidos prazo e investimento?", a: "Os dois dependem do que será construído e são informados na proposta. Projetos maiores podem ser divididos em etapas." },
  { q: "A solução se integra aos sistemas atuais?", a: "Em muitos casos, sim. Depende de como cada sistema permite acessar os dados, e isso é verificado no início do projeto." },
  { q: "A JVR atende empresas de pequeno porte?", a: "Sim. O tamanho do projeto acompanha a necessidade de cada empresa." },
]
