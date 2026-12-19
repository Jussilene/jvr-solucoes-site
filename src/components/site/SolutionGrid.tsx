import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import SolutionVisual, { SolutionIcon } from "@/components/site/SolutionVisual"
import { groups, solutions, type Group } from "@/content/solutions"
import { followPointer } from "@/lib/glow"
import { cn } from "@/lib/utils"

/** Larguras do grid (em 12 colunas) conforme a quantidade de soluções do grupo. */
const layouts: Record<number, string[]> = {
  3: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-12"],
  4: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"],
  6: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"],
}

export default function SolutionGrid({ group }: { group: Group }) {
  const items = solutions.filter((s) => s.group === group)
  return (
    <ul onPointerMove={followPointer} className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
      {items.map((s, i) => {
        const span = layouts[items.length]?.[i] ?? "lg:col-span-6"
        const full = span.endsWith("12")
        return (
          <li key={s.slug} className={cn("rise", span, full && "md:col-span-2")}>
            <Link to={`/solucoes/${s.slug}`} className={cn("card group flex h-full flex-col overflow-hidden", full && "lg:flex-row-reverse")}>
              <SolutionVisual slug={s.slug} className={cn("border-b border-white/10", full && "lg:w-[55%] lg:border-b-0 lg:border-l")} />
              <span className={cn("relative flex flex-1 flex-col p-6 sm:p-8", full && "lg:justify-center lg:p-12")}>
                <span className="flex items-center gap-3">
                  <SolutionIcon slug={s.slug} className="h-7 w-7 shrink-0 text-gold" />
                  <h3 className="text-2xl font-medium leading-tight tracking-[-.02em]">{s.name}</h3>
                </span>
                <span className="mt-3 block leading-relaxed text-soft">{s.summary}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 font-medium text-gold">
                  Conhecer solução
                  <ArrowRight className="go h-4 w-4 transition-transform" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Vitrine da página inicial: um grupo de soluções por vez. */
export function SolutionShowcase() {
  const [active, setActive] = useState<Group>("ia")
  return (
    <>
      <div role="group" aria-label="Áreas de solução" className="glass mb-8 grid w-full grid-cols-3 gap-1 rounded-lg p-1 sm:flex sm:w-fit">
        {groups.map((g) => (
          <button key={g.id} type="button" aria-pressed={g.id === active} onClick={() => setActive(g.id)} className={cn("min-h-11 rounded-md px-1 py-2 text-sm font-medium transition-colors sm:px-6 sm:text-base", g.id === active ? "bg-gold text-ink" : "text-[#cfdbee] hover:bg-white/10 hover:text-white")}>
            {g.title}
          </button>
        ))}
      </div>
      <div key={active} className="swap"><SolutionGrid group={active} /></div>
    </>
  )
}
