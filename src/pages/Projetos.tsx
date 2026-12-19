import { useState } from "react"
import { ContactBand } from "@/components/site/Blocks"
import PageHeader from "@/components/site/PageHeader"
import ProjectGrid from "@/components/site/ProjectGrid"
import { projectCategories, projects, type ProjectCategory } from "@/content/projects"
import { cn } from "@/lib/utils"

// Um filtro aparece assim que existir um projeto publicado na categoria.
const filters = ["Todos" as const, ...projectCategories.filter((c) => projects.some((p) => p.categories.includes(c)))]

export default function Projetos() {
  const [filter, setFilter] = useState<"Todos" | ProjectCategory>("Todos")
  const shown = projects.filter((p) => filter === "Todos" || p.categories.includes(filter))

  return (
    <>
      <PageHeader title="Da complexidade à solução." stage={3}>
        O contexto, o desafio e o caminho escolhido em cada projeto.
      </PageHeader>
      <section className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="sr-only">Projetos</h2>
          <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className={cn("min-h-11 rounded-md border px-4 py-2 font-medium transition-colors", f === filter ? "border-navy bg-navy text-white" : "border-[#b5c1d4] text-slate hover:border-navy hover:text-ink")}>
                {f}
              </button>
            ))}
          </div>
          <p role="status" className="mb-10 mt-5 text-slate">{shown.length === 1 ? "1 projeto" : `${shown.length} projetos`}</p>
          <ProjectGrid items={shown} />
        </div>
      </section>
      <ContactBand />
    </>
  )
}
