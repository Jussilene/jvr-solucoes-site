import { ArrowRight, ExternalLink } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { ContactBand } from "@/components/site/Blocks"
import PageHeader from "@/components/site/PageHeader"
import { projects } from "@/content/projects"
import NaoEncontrada from "@/pages/NaoEncontrada"

export default function Projeto() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NaoEncontrada />
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const story = [
    ["Contexto", project.context],
    ["Desafio", project.challenge],
    ["Solução", project.solution],
  ]

  return (
    <>
      <PageHeader title={project.name} before={<><Link to="/projetos" className="link">Projetos</Link><span aria-hidden="true"> / </span>{project.kind}</>}>
        <p>{project.summary}</p>
        {project.url && (
          <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-outline mt-8 text-base">
            Visitar projeto
            <ExternalLink aria-hidden="true" />
          </a>
        )}
      </PageHeader>

      <section className="bg-paper pb-20 text-ink lg:pb-32">
        {project.image && (
          <div className="bg-navy [background-image:linear-gradient(to_bottom,transparent_50%,#F5F7FA_50%)]">
            <div className="wrap"><img src={project.image} alt={`Tela inicial do projeto ${project.name}`} width="1200" height="750" className="w-full rounded-xl border border-line shadow-panel" /></div>
          </div>
        )}
        <div className="wrap pt-16 lg:pt-28">
          {story.map(([title, text]) => (
            <div key={title} className="grid gap-3 border-t border-line py-9 lg:grid-cols-[.5fr_1fr] lg:py-12">
              <h2 className="text-2xl font-medium lg:text-3xl">{title}</h2>
              <p className="max-w-3xl text-lg leading-relaxed text-slate lg:text-xl lg:leading-relaxed">{text}</p>
            </div>
          ))}
          <div className="grid gap-6 border-t border-line py-9 lg:grid-cols-[.5fr_1fr] lg:py-12">
            <h2 className="text-2xl font-medium lg:text-3xl">Fluxo</h2>
            <ol className="grid gap-3 sm:grid-cols-4">
              {project.flow.map((step, i) => (
                <li key={step} className="border-t-2 border-cobalt pt-3"><span className="text-slate">{i + 1}. </span><span className="font-medium">{step}</span></li>
              ))}
            </ol>
          </div>
          <div className="grid gap-6 border-t border-line py-9 lg:grid-cols-[.5fr_1fr] lg:py-12">
            <h2 className="text-2xl font-medium lg:text-3xl">O que a solução oferece</h2>
            <ul className="space-y-2 text-lg">{project.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          {project.results && (
            <div className="grid gap-6 border-t border-line py-9 lg:grid-cols-[.5fr_1fr] lg:py-12">
              <h2 className="text-2xl font-medium lg:text-3xl">Resultados</h2>
              <ul className="space-y-2 text-lg">{project.results.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          )}
          <div className="grid gap-3 border-y border-line py-9 lg:grid-cols-[.5fr_1fr] lg:py-12">
            <h2 className="text-2xl font-medium lg:text-3xl">Tecnologias</h2>
            <p className="text-lg text-slate">{project.technologies.join(", ")}</p>
          </div>
          <Link to={`/projetos/${next.slug}`} className="group mt-12 flex items-center justify-between gap-6">
            <span><span className="text-slate">Próximo projeto</span><span className="mt-1 block text-3xl font-medium tracking-[-.02em] lg:text-4xl">{next.name}</span></span>
            <ArrowRight className="go h-7 w-7 shrink-0 text-cobalt transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
