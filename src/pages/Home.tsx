import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import ContactBand from "@/components/site/ContactBand"
import Labs from "@/components/site/Labs"
import ProductGrid from "@/components/site/ProductGrid"
import ProjectGrid from "@/components/site/ProjectGrid"
import { Intro, Method, Problems, Segments, Strengths, TechMap, Trust } from "@/components/site/Sections"
import { SolutionShowcase } from "@/components/site/SolutionGrid"
import Story from "@/components/site/Story"

export default function Home() {
  return (
    <>
      <Story />
      <Intro />

      <section id="solucoes" className="section border-t border-white/10 bg-navy">
        <div className="wrap">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:mb-14 lg:flex-row lg:items-end">
            <h2 className="title">Tecnologia construída para a realidade do seu negócio.</h2>
            <Link to="/solucoes" className="link shrink-0 text-gold">
              Ver todas as soluções
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
          <SolutionShowcase />
        </div>
      </section>

      <Problems />
      <Method />
      <Segments />

      <section id="produtos" className="section border-t border-white/10 bg-navy">
        <div className="wrap">
          <h2 className="title">Produtos próprios, nascidos de problemas concretos.</h2>
          <p className="lead mb-12 mt-6 text-soft lg:mb-16">Soluções voltadas à rotina financeira e fiscal, com demonstrações que você pode explorar agora.</p>
          <ProductGrid />
        </div>
      </section>

      <section id="projetos" className="ambient section">
        <div className="wrap">
          <div className="mb-12 flex flex-col items-start justify-between gap-5 lg:mb-16 lg:flex-row lg:items-end">
            <h2 className="title">Da complexidade à solução.</h2>
            <Link to="/projetos" className="link shrink-0 text-gold">
              Ver todos os projetos
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <section id="labs" className="ambient-deep section overflow-hidden border-t border-white/10">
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

      <TechMap />
      <Strengths />
      <Trust />
      <ContactBand />
    </>
  )
}
