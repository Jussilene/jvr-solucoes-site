import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import FlowDiagram from "@/components/site/FlowDiagram"
import { contactLink } from "@/lib/contact"
import { solutions } from "@/content/solutions"
import { cn } from "@/lib/utils"

/** Índice das capacidades: escolher um nome mostra o fluxo, os benefícios e o próximo passo. */
export default function SolutionExplorer() {
  const [active, setActive] = useState(0)
  const solution = solutions[active]

  return (
    <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
      <ul className="hidden border-t border-white/10 lg:block">
        {solutions.map((s, i) => (
          <li key={s.slug} className="border-b border-white/10">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn("relative w-full py-[1.05rem] pl-5 text-left text-xl font-medium tracking-[-.01em] transition-colors", i === active ? "text-white" : "text-soft hover:text-white")}
            >
              <span aria-hidden="true" className={cn("absolute inset-y-3 left-0 w-0.5 origin-center bg-gold transition-transform duration-300", i === active ? "scale-y-100" : "scale-y-0")} />
              {s.name}
            </button>
          </li>
        ))}
      </ul>
      <label className="grid gap-2 text-soft lg:hidden">
        Escolha uma solução
        <select value={active} onChange={(e) => setActive(Number(e.target.value))} className="w-full rounded-md border border-white/40 bg-surface px-4 py-3.5 text-lg text-white">
          {solutions.map((s, i) => <option key={s.slug} value={i}>{s.name}</option>)}
        </select>
      </label>

      <div aria-live="polite" className="lg:min-h-[43rem]">
        <div key={solution.slug} className="swap">
          <div className="grid-bg rounded-xl border border-white/10 bg-[#0b1630] px-3 py-8 sm:px-8 sm:py-10">
            <FlowDiagram flow={solution.flow} />
          </div>
          <h3 className="mt-8 text-3xl font-medium tracking-[-.02em]">{solution.headline}</h3>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-soft">{solution.summary}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-3">
            {solution.benefits.map((b) => <li key={b} className="border-t border-gold/60 pt-3 leading-snug">{b}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to={contactLink({ necessidade: solution.need })} className="btn btn-outline">Falar sobre essa necessidade</Link>
            <Link to={`/solucoes/${solution.slug}`} className="link text-gold">
              Ver aplicações<span className="sr-only"> de {solution.name}</span>
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
