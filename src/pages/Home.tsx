import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ContactBand, Segments, Timeline } from "@/components/site/Blocks"
import Labs from "@/components/site/Labs"
import ProductGrid from "@/components/site/ProductGrid"
import ProjectGrid from "@/components/site/ProjectGrid"
import SolutionExplorer from "@/components/site/SolutionExplorer"
import Story from "@/components/site/Story"

export default function Home() {
  return (
    <>
      <Story />

      <section id="solucoes" className="section border-t border-white/10 bg-abyss">
        <div className="wrap">
          <h2 className="title">Tecnologia construída para a realidade do seu negócio.</h2>
          <p className="lead mb-12 mt-6 text-soft lg:mb-16">
            Transformamos desafios empresariais em soluções tecnológicas inteligentes, conectando engenharia de software, inteligência artificial e visão de negócios.
          </p>
          <SolutionExplorer />
        </div>
      </section>

      <Segments />

      <section id="labs" className="section overflow-hidden bg-abyss">
        <div className="wrap">
          <h2 className="title mb-10 lg:mb-14">JVR Labs. Explore a tecnologia em funcionamento.</h2>
          <Labs>
            <Link to="/labs" className="link mt-5 text-gold">
              Conhecer o JVR Labs
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </Labs>
        </div>
      </section>

      <section id="produtos" className="section bg-navy">
        <div className="wrap">
          <h2 className="title">JVR Products. Tecnologia própria, nascida de problemas concretos.</h2>
          <p className="lead mb-12 mt-6 text-soft lg:mb-16">Soluções voltadas à rotina financeira e fiscal, com demonstrações que você pode explorar agora.</p>
          <ProductGrid />
        </div>
      </section>

      <section id="projetos" className="section bg-paper text-ink">
        <div className="wrap">
          <div className="mb-12 flex flex-col items-start justify-between gap-5 lg:mb-16 lg:flex-row lg:items-end">
            <h2 className="title">Da complexidade à solução.</h2>
            <Link to="/projetos" className="link text-cobalt">
              Ver todos os projetos
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <Timeline />
      <ContactBand />
    </>
  )
}
