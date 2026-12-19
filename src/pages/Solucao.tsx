import { ArrowRight } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { ContactBand } from "@/components/site/Blocks"
import FlowDiagram from "@/components/site/FlowDiagram"
import PageHeader from "@/components/site/PageHeader"
import { groups, solutions } from "@/content/solutions"
import { contactLink } from "@/lib/contact"
import { sentence } from "@/lib/utils"
import NaoEncontrada from "@/pages/NaoEncontrada"

export default function Solucao() {
  const { slug } = useParams()
  const solution = solutions.find((s) => s.slug === slug)
  if (!solution) return <NaoEncontrada />
  const group = groups.find((g) => g.id === solution.group)!
  const related = solutions.filter((s) => s.group === solution.group && s !== solution)

  return (
    <>
      <PageHeader title={solution.headline} stage={group.stage} before={<><Link to="/solucoes" className="link">Soluções</Link><span aria-hidden="true"> / </span>{solution.name}</>}>
        {solution.intro}
      </PageHeader>

      <section className="section border-t border-white/10 bg-abyss">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="title">O que muda na rotina</h2>
            <ul className="mt-8 border-t border-white/15 text-lg lg:text-xl">
              {solution.benefits.map((b) => <li key={b} className="border-b border-white/15 py-4">{b}</li>)}
            </ul>
          </div>
          <div className="grid-bg rounded-xl border border-white/10 bg-[#0b1630] px-3 py-8 sm:px-8 sm:py-12"><FlowDiagram flow={solution.flow} /></div>
        </div>
      </section>

      <section className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="title">Aplicações possíveis</h2>
          <dl className="mt-12 lg:mt-16">
            {solution.applications.map((a) => (
              <div key={a.title} className="grid gap-2 border-t border-line py-8 lg:grid-cols-2 lg:gap-16">
                <dt className="text-2xl font-medium tracking-[-.015em] lg:text-3xl">{a.title}</dt>
                <dd className="text-lg leading-relaxed text-slate">{a.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 rounded-xl bg-navy p-7 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h3 className="text-xl font-medium">O que pode fazer parte</h3>
              <p className="mt-2 max-w-2xl text-lg leading-relaxed text-soft">{sentence(solution.scope)}</p>
            </div>
            <Link to={contactLink({ necessidade: solution.need })} className="btn btn-gold mt-6 shrink-0 lg:mt-0">Falar sobre essa necessidade</Link>
          </div>
        </div>
      </section>

      <nav aria-label="Soluções relacionadas" className="bg-navy">
        <div className="wrap grid divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          {related.map((s) => (
            <Link key={s.slug} to={`/solucoes/${s.slug}`} className="group flex items-center justify-between gap-5 py-9 transition-colors hover:text-gold md:px-10 md:py-14 md:first:pl-0 md:last:pr-0">
              <span className="text-2xl font-medium tracking-[-.015em]">{s.name}</span>
              <ArrowRight className="go h-5 w-5 shrink-0 text-gold transition-transform" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
      <ContactBand necessidade={solution.need} />
    </>
  )
}
