import { LockKeyhole } from "lucide-react"
import { Link } from "react-router-dom"
import Logo from "@/components/site/Logo"
import { solutions } from "@/content/solutions"
import { EMAIL, PHONE_LABEL, whatsappUrl } from "@/lib/contact"

const columns: { title: string; links: [string, string][] }[] = [
  { title: "Soluções", links: [...solutions.map((s): [string, string] => [`/solucoes/${s.slug}`, s.name])] },
  { title: "Explore", links: [["/produtos", "Produtos"], ["/projetos", "Projetos"], ["/labs", "JVR Labs"], ["/insights", "Insights"]] },
  { title: "Empresa", links: [["/empresa#sobre", "Quem Somos"], ["/empresa#proposito", "Propósito"], ["/empresa#valores", "Valores"], ["/empresa#metodologia", "Metodologia"], ["/empresa#tecnologias", "Tecnologias"], ["/contato", "Contato"]] },
  {
    title: "Confiança e legal",
    links: [
      ["/central-de-confianca", "Central de Confiança"],
      ["/termos", "Termos de Uso"],
      ["/privacidade", "Política de Privacidade"],
      ["/cookies", "Política de Cookies"],
      ["/ia-responsavel", "Uso Responsável de IA"],
      ["/contratacao", "Condições de Contratação"],
      ["/seguranca", "Segurança da Informação"],
      ["/confidencialidade", "Confidencialidade"],
      ["/propriedade-intelectual", "Propriedade Intelectual"],
      ["/privacidade#canal", "Canal de privacidade"],
      ["/vulnerabilidades", "Comunicar vulnerabilidade"],
      ["/cookies#preferencias", "Preferências de cookies"],
    ],
  },
]

/** Aparece somente quando a página realmente foi carregada por HTTPS. */
export function HttpsSeal() {
  if (window.location.protocol !== "https:") return null
  return (
    <Link to="/central-de-confianca#seguranca" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-sm text-soft hover:border-white/50 hover:text-white">
      <LockKeyhole className="h-4 w-4 text-gold" aria-hidden="true" />
      Conexão protegida por HTTPS
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-abyss text-soft">
      <div aria-hidden="true" className="wire h-px opacity-70" />
      <div className="wrap pb-10 pt-16 lg:pt-24">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.4fr_.7fr_.8fr_1.2fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="h-24 w-auto" />
            <p className="mt-6 max-w-xs leading-relaxed">Empresa brasileira de tecnologia, de Curitiba. Desenvolvemos inteligência artificial aplicada, sistemas, automações e integrações sob medida.</p>
            <ul className="mt-5 space-y-1">
              <li><a className="inline-block py-1 hover:text-white" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a className="inline-block py-1 hover:text-white" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp {PHONE_LABEL}</a></li>
            </ul>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-medium text-white">{column.title}</h2>
              <ul className="mt-4 space-y-1">
                {column.links.map(([to, label]) => <li key={to}><Link to={to} className="inline-block py-1 hover:text-white">{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 border-t border-white/10 pt-7 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} JVR Soluções Inteligentes. Todos os direitos reservados.</p>
          <HttpsSeal />
        </div>
      </div>
    </footer>
  )
}
