import { Link } from "react-router-dom"
import PageHeader from "@/components/site/PageHeader"

/** Espaço reservado. Ao publicar o primeiro artigo, crie a lista em src/content e retire o noindex em seo.ts. */
export default function Insights() {
  return (
    <PageHeader title="Insights">
      <p>Este espaço receberá conteúdos da JVR sobre engenharia de software, automação e inteligência artificial aplicada. Ainda não há artigos publicados.</p>
      <div className="mt-8 flex flex-wrap gap-4 text-base">
        <Link to="/labs" className="btn btn-gold">Explorar o JVR Labs</Link>
        <Link to="/projetos" className="btn btn-outline">Ver projetos</Link>
      </div>
    </PageHeader>
  )
}
