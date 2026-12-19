// Usado pela página e pelo build (vite.config.ts): mantenha os imports relativos.
import { products } from "./products.ts"
import { projects } from "./projects.ts"
import { solutions } from "./solutions.ts"

export const SITE = "https://www.jvrsolucoes.com.br"
const BRAND = "JVR Soluções Inteligentes"

export type Seo = { title: string; description: string; noindex?: boolean }

const page = (name: string, description: string, noindex?: boolean): Seo => ({ title: `${name} | ${BRAND}`, description, noindex })

const notFound = page("Página não encontrada", "O endereço acessado não existe no site da JVR Soluções Inteligentes.", true)

export const seo: Record<string, Seo> = {
  "/": { title: `${BRAND} | Engenharia de software, IA e automação`, description: "Empresa brasileira de tecnologia. Desenvolvemos sistemas, automações e soluções de inteligência artificial sob medida para empresas." },
  "/solucoes": page("Soluções", "Inteligência artificial, agentes, automação, bots, extensões, integrações, dashboards, planilhas, sistemas, MVPs e sites sob medida."),
  ...Object.fromEntries(solutions.map((s) => [`/solucoes/${s.slug}`, page(s.name, s.summary)])),
  "/produtos": page("Produtos", "Soluções próprias da JVR para conciliação bancária, fornecedores, notas de serviço e análise de custos."),
  ...Object.fromEntries(products.map((p) => [`/produtos/${p.slug}`, page(p.name, p.description)])),
  "/projetos": page("Projetos", "Contexto, desafio e solução de projetos desenvolvidos pela JVR."),
  ...Object.fromEntries(projects.map((p) => [`/projetos/${p.slug}`, page(p.name, p.summary)])),
  "/labs": page("JVR Labs", "Demonstrações interativas de automação e leitura de documentos, com dados fictícios."),
  "/empresa": page("Empresa", "Quem somos, propósito, missão, visão, valores, diferenciais e metodologia da JVR Soluções Inteligentes."),
  "/contato": page("Contato", "Conte qual desafio a sua empresa precisa resolver. Avaliamos as possibilidades de construir uma solução adequada."),
  "/central-de-confianca": page("Central de Confiança", "Segurança, privacidade, desenvolvimento seguro e uso responsável de IA na JVR."),
  "/insights": page("Insights", "Conteúdos da JVR sobre engenharia de software, automação e inteligência artificial.", true),
  "/termos": page("Termos de Uso", "Condições de acesso e uso do site da JVR Soluções Inteligentes."),
  "/privacidade": page("Política de Privacidade", "Como a JVR Soluções Inteligentes trata os dados pessoais recebidos por este site."),
  "/cookies": page("Política de Cookies", "Situação do uso de cookies no site da JVR e como gerenciar preferências."),
  "/ia-responsavel": page("Uso Responsável de IA", "Princípios, limites e supervisão humana no uso de inteligência artificial pela JVR."),
  "/contratacao": page("Condições de Contratação", "Condições gerais para projetos e serviços de tecnologia contratados com a JVR."),
  "/seguranca": page("Segurança da Informação", "Medidas de segurança deste site e critérios considerados nos projetos da JVR."),
  "/confidencialidade": page("Confidencialidade", "Como a JVR trata informações confidenciais antes, durante e depois de um projeto."),
  "/propriedade-intelectual": page("Propriedade Intelectual", "Titularidade, licenças, código-fonte e uso de marcas no relacionamento com a JVR."),
  "/vulnerabilidades": page("Comunicação de Vulnerabilidades", "Como comunicar com responsabilidade uma possível falha de segurança no site da JVR."),
}

const clean = (path: string) => path.replace(/\/+$/, "") || "/"

export const seoFor = (path: string) => seo[clean(path)] ?? notFound

/** A hospedagem serve cada página como pasta, por isso o endereço oficial termina com barra. */
export const pageUrl = (path: string) => `${SITE}${clean(path) === "/" ? "/" : `${clean(path)}/`}`

export const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organizacao`,
      name: BRAND,
      alternateName: "JVR",
      url: `${SITE}/`,
      logo: `${SITE}/apple-touch-icon.png`,
      description: seo["/"].description,
      email: "jvr.solucoes8@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
    },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: BRAND, inLanguage: "pt-BR", publisher: { "@id": `${SITE}/#organizacao` } },
  ],
}
