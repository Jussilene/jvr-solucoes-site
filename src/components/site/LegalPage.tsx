import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import PageHeader from "@/components/site/PageHeader"
import type { LegalDoc } from "@/content/legal/types"

const others: [string, string][] = [
  ["/termos", "Termos de Uso"],
  ["/privacidade", "Política de Privacidade"],
  ["/cookies", "Política de Cookies"],
  ["/ia-responsavel", "Uso Responsável de IA"],
  ["/contratacao", "Condições de Contratação"],
  ["/seguranca", "Segurança da Informação"],
  ["/confidencialidade", "Confidencialidade"],
  ["/propriedade-intelectual", "Propriedade Intelectual"],
  ["/vulnerabilidades", "Comunicação de Vulnerabilidades"],
]

const letter = (i: number) => String.fromCharCode(97 + i)

/** Documento com índice navegável e cláusulas numeradas a partir do conteúdo. */
export default function LegalPage({ doc, children }: { doc: LegalDoc; children?: ReactNode }) {
  return (
    <>
      <PageHeader title={doc.title} before={<Link to="/central-de-confianca" className="link">Central de Confiança</Link>}>{doc.intro}</PageHeader>
      <div className="bg-paper text-ink">
        <div className="wrap grid gap-12 py-14 lg:grid-cols-[19rem_1fr] lg:gap-20 lg:py-24">
          <nav aria-label="Índice do documento" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto">
            <details open className="rounded-lg border border-line bg-white p-5 lg:border-0 lg:bg-transparent lg:p-0">
              <summary className="cursor-pointer font-medium">Índice</summary>
              <ol className="mt-3 text-[15px]">
                {doc.sections.map((s, i) => (
                  <li key={s.id}><a href={`#${s.id}`} className="flex gap-2.5 py-1.5 leading-snug text-slate hover:text-ink hover:underline"><span className="w-5 shrink-0 tabular-nums">{i + 1}.</span>{s.title}</a></li>
                ))}
              </ol>
            </details>
          </nav>

          <article className="min-w-0 max-w-[46rem]">
            <p className="border-b border-line pb-6 text-slate">Versão {doc.version}. Última atualização: {doc.updatedAt}.</p>
            {doc.sections.map((section, i) => (
              <section key={section.id} id={section.id} className="border-b border-line py-9">
                <h2 className="text-2xl font-medium tracking-[-.015em]">{i + 1}. {section.title}</h2>
                {section.clauses.map((clause, j) => {
                  const { text, items } = typeof clause === "string" ? { text: clause, items: undefined } : clause
                  return (
                    <div key={text} className="mt-4 grid grid-cols-[2.6rem_1fr] leading-relaxed">
                      <span className="tabular-nums text-slate">{i + 1}.{j + 1}</span>
                      <div className="min-w-0 break-words">
                        <p>{text}</p>
                        {items && (
                          <ol className="mt-2 space-y-1.5">
                            {items.map((item, k) => <li key={item} className="flex gap-2.5"><span className="shrink-0 text-slate">{letter(k)})</span>{item}</li>)}
                          </ol>
                        )}
                      </div>
                    </div>
                  )
                })}
              </section>
            ))}
            {children}
            <nav aria-label="Outros documentos" className="pt-10">
              <h2 className="text-xl font-medium">Outros documentos</h2>
              <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
                {others.filter(([, label]) => label !== doc.title).map(([to, label]) => <li key={to}><Link to={to} className="link text-cobalt">{label}</Link></li>)}
              </ul>
            </nav>
          </article>
        </div>
      </div>
    </>
  )
}
