import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ContactBand, Segments } from "@/components/site/Blocks"
import FlowDiagram from "@/components/site/FlowDiagram"
import PageHeader from "@/components/site/PageHeader"
import { groups, solutions } from "@/content/solutions"
import { cn, sentence } from "@/lib/utils"

export default function Solucoes() {
  return (
    <>
      <PageHeader title="Tecnologia construída para a realidade do seu negócio." stage={0}>
        Você descreve o desafio. Nós identificamos os gargalos, projetamos a solução e a desenvolvemos com você.
      </PageHeader>

      {groups.map((group, g) => {
        const [first, ...rest] = solutions.filter((s) => s.group === group.id)
        return (
          <section key={group.id} id={group.id} className={cn("section border-t border-white/10", g % 2 ? "bg-navy" : "bg-abyss")}>
            <div className="wrap">
              <h2 className="title">{group.title}</h2>
              <p className="lead mt-5 text-soft">{group.text}</p>

              <div className={cn("mt-12 grid gap-10 lg:mt-16 lg:items-center lg:gap-16", g % 2 ? "lg:grid-cols-[1.15fr_.85fr]" : "lg:grid-cols-[.85fr_1.15fr]")}>
                <div className={cn(g % 2 && "lg:order-2")}>
                  <h3 className="text-3xl font-medium tracking-[-.02em] lg:text-4xl">{first.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-soft">{first.intro}</p>
                  <p className="mt-4 leading-relaxed">{sentence(first.scope)}</p>
                  <Link to={`/solucoes/${first.slug}`} className="link mt-5 text-gold">
                    Ver aplicações<span className="sr-only"> de {first.name}</span>
                    <ArrowRight className="go" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid-bg rounded-xl border border-white/10 bg-[#0b1630] px-3 py-8 sm:px-8 sm:py-10"><FlowDiagram flow={first.flow} /></div>
              </div>

              <div className="mt-12 grid gap-x-16 border-t border-white/10 md:grid-cols-2 lg:mt-16">
                {rest.map((s) => (
                  <Link key={s.slug} to={`/solucoes/${s.slug}`} className="group block border-b border-white/10 py-8 md:border-b-0">
                    <h3 className="flex items-start justify-between gap-4 text-2xl font-medium tracking-[-.015em] transition-colors group-hover:text-gold">
                      {s.name}
                      <ArrowRight className="go mt-1.5 h-5 w-5 shrink-0 text-gold transition-transform" aria-hidden="true" />
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed text-soft">{s.summary}</p>
                    <p className="mt-3 leading-relaxed">{sentence(s.scope)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <Segments />
      <ContactBand />
    </>
  )
}
