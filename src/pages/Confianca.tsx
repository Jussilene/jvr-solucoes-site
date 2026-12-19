import { Link } from "react-router-dom"
import { HttpsSeal } from "@/components/site/Footer"
import PageHeader from "@/components/site/PageHeader"
import { trustTopics, type ControlState } from "@/content/trust"
import { cn } from "@/lib/utils"

const look: Record<ControlState, string> = {
  "Em prática neste site": "bg-[#d9efe3] text-[#124a33]",
  "Definido em cada contrato": "bg-[#dfe8f6] text-[#1c3f74]",
  "Planejado": "bg-[#fbe9c0] text-[#5b3f04]",
}

const documents = [
  { to: "/termos", title: "Termos de Uso", text: "Condições de acesso e uso do site." },
  { to: "/privacidade", title: "Política de Privacidade", text: "Dados tratados, finalidades e direitos do titular." },
  { to: "/cookies", title: "Política de Cookies", text: "Situação atual e preferências." },
  { to: "/ia-responsavel", title: "Uso Responsável de IA", text: "Limites, supervisão e transparência." },
  { to: "/contratacao", title: "Condições de Contratação", text: "Da proposta ao encerramento de um projeto." },
  { to: "/confidencialidade", title: "Confidencialidade e PI", text: "Sigilo, código-fonte e direitos sobre a solução." },
  { to: "/vulnerabilidades", title: "Comunicação de Vulnerabilidades", text: "Como relatar uma falha com responsabilidade." },
]

export default function Confianca() {
  return (
    <>
      <PageHeader title="Central de Confiança">
        <p>O que já está em prática, o que é definido com cada cliente e o que ainda está planejado.</p>
        <div className="mt-7 text-base"><HttpsSeal /></div>
      </PageHeader>

      <section className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="title">Segurança, privacidade e uso de tecnologia</h2>
          <div className="mt-12 lg:mt-16">
            {trustTopics.map((topic) => (
              <section key={topic.id} id={topic.id} className="grid gap-6 border-t border-line py-9 lg:grid-cols-[.7fr_1fr] lg:gap-16 lg:py-11">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-.015em]">{topic.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{topic.text}</p>
                </div>
                <ul className="space-y-4">
                  {topic.controls.map((c) => (
                    <li key={c.text} className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-6">
                      <span className="leading-relaxed">{c.text}</span>
                      <span className={cn("shrink-0 rounded px-2 py-1 text-sm font-medium", look[c.state])}>{c.state}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="documentos" className="section bg-navy">
        <div className="wrap">
          <h2 className="title">Documentos</h2>
          <ul className="mt-10 grid border-t border-white/15 md:grid-cols-2 md:gap-x-16">
            {documents.map((d) => (
              <li key={d.to} className="border-b border-white/15">
                <Link to={d.to} className="group block py-6">
                  <span className="text-xl font-medium transition-colors group-hover:text-gold">{d.title}</span>
                  <span className="mt-1 block text-soft">{d.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
