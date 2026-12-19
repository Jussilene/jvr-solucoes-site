import { useState } from "react"
import ContactBand from "@/components/site/ContactBand"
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
      <section className="section ambient">
        <div className="wrap">
          <h2 className="sr-only">Projetos</h2>
          <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className={cn("min-h-11 rounded-md border px-4 py-2 font-medium transition-colors", f === filter ? "border-gold bg-gold text-ink" : "border-white/30 text-soft hover:border-white hover:text-white")}>
                {f}
              </button>
            ))}
          </div>
          <p role="status" className="mb-10 mt-5 text-soft">{shown.length === 1 ? "1 projeto" : `${shown.length} projetos`}</p>
          <ProjectGrid items={shown} />
        </div>
      </section>
      <ContactBand />
    </>
  )
}
