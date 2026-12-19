import ContactBand from "@/components/site/ContactBand"
import PageHeader from "@/components/site/PageHeader"
import { Problems, Segments } from "@/components/site/Sections"
import SolutionGrid from "@/components/site/SolutionGrid"
import { groups } from "@/content/solutions"
import { cn } from "@/lib/utils"

export default function Solucoes() {
  return (
    <>
      <PageHeader title="Tecnologia construída para a realidade do seu negócio." stage={0}>
        Você descreve o desafio. Nós identificamos os gargalos, projetamos a solução e a desenvolvemos com você.
      </PageHeader>
      {groups.map((group, i) => (
        <section key={group.id} id={group.id} className={cn("section border-t border-white/10", i % 2 ? "bg-navy" : "ambient-deep")}>
          <div className="wrap">
            <h2 className="title">{group.title}</h2>
            <p className="lead mb-12 mt-5 text-soft lg:mb-16">{group.text}</p>
            <SolutionGrid group={group.id} />
          </div>
        </section>
      ))}
      <Problems />
      <Segments />
      <ContactBand />
    </>
  )
}
