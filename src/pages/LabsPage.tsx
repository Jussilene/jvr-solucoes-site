import { Link } from "react-router-dom"
import { ContactBand } from "@/components/site/Blocks"
import Labs from "@/components/site/Labs"
import PageHeader from "@/components/site/PageHeader"

const notes = [
  { title: "Dados fictícios", text: "Empresas, documentos e valores foram criados para o exemplo." },
  { title: "Tudo no seu navegador", text: "As demonstrações não recebem arquivos nem enviam informações." },
  { title: "Simulação, e não processamento real", text: "As telas mostram a experiência de uso. Nenhum modelo de IA é executado aqui." },
]

export default function LabsPage() {
  return (
    <>
      <PageHeader title="Explore a tecnologia em funcionamento.">
        O JVR Labs reúne demonstrações interativas para mostrar, na prática, como uma solução pode atuar na rotina da empresa.
      </PageHeader>
      <section className="section overflow-hidden border-t border-white/10 bg-abyss">
        <div className="wrap">
          <h2 className="title mb-10 lg:mb-14">Escolha uma demonstração.</h2>
          <Labs />
        </div>
      </section>
      <section className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="title">O que você está vendo</h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {notes.map((n) => (
              <div key={n.title} className="border-t-2 border-cobalt pt-5">
                <dt className="text-xl font-medium">{n.title}</dt>
                <dd className="mt-2 leading-relaxed text-slate">{n.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-slate">
            Estas demonstrações ilustram ideias presentes nos <Link to="/produtos" className="font-medium text-cobalt underline underline-offset-4">produtos da JVR</Link>.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
