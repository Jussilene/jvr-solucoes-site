import { Link } from "react-router-dom"
import PageHeader from "@/components/site/PageHeader"

export default function NaoEncontrada() {
  return (
    <PageHeader title="Página não encontrada">
      <p>O endereço pode ter mudado ou sido digitado de outra forma.</p>
      <div className="mt-8 flex flex-wrap gap-4 text-base">
        <Link to="/" className="btn btn-gold">Ir para o início</Link>
        <Link to="/solucoes" className="btn btn-outline">Ver soluções</Link>
      </div>
    </PageHeader>
  )
}
