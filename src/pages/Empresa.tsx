import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ContactBand, Timeline } from "@/components/site/Blocks"
import PageHeader from "@/components/site/PageHeader"
import { about, commitment, leadership, mission, purpose, strengths, technologies, values, vision } from "@/content/company"

export default function Empresa() {
  return (
    <>
      <PageHeader title="Engenharia, inteligência artificial e visão de negócio." stage={0}>
        Uma empresa brasileira de tecnologia que parte do problema para chegar à solução.
      </PageHeader>

      <section id="sobre" className="section bg-paper text-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[.5fr_1fr] lg:gap-16">
          <h2 className="title">Quem somos</h2>
          <div className="space-y-6 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section bg-abyss">
        <div className="wrap">
          <h2 className="text-xl font-medium text-gold">Propósito</h2>
          <p className="title mt-4 !max-w-5xl">{purpose}</p>
          <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-2 lg:gap-20">
            {[["missao", "Missão", mission], ["visao", "Visão", vision]].map(([id, title, text]) => (
              <div key={id} id={id} className="border-t border-white/20 pt-7">
                <h2 className="text-2xl font-medium lg:text-3xl">{title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-soft lg:text-xl lg:leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="valores" className="section bg-navy">
        <div className="wrap grid gap-10 lg:grid-cols-[.5fr_1fr] lg:gap-16">
          <div>
            <h2 className="title">Valores</h2>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-soft">{commitment}</p>
          </div>
          <ul className="grid self-start border-t border-white/15 sm:grid-cols-2 sm:gap-x-12">
            {values.map((v) => <li key={v} className="border-b border-white/15 py-5 text-xl font-medium">{v}</li>)}
          </ul>
        </div>
      </section>

      <section id="diferenciais" className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="title">O que você encontra ao trabalhar conosco</h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
            {strengths.map((s) => (
              <div key={s.title}>
                <dt className="text-xl font-medium leading-snug">{s.title}</dt>
                <dd className="mt-2 leading-relaxed text-slate">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Timeline />

      {leadership.length > 0 && (
        <section id="lideranca" className="section bg-paper text-ink">
          <div className="wrap">
            <h2 className="title">Liderança</h2>
            <ul className="mt-12 grid gap-12 md:grid-cols-2">
              {leadership.map((p) => (
                <li key={p.name}>
                  {p.photo && <img src={p.photo} alt={p.name} loading="lazy" className="mb-5 aspect-[4/3] w-full rounded-xl object-cover" />}
                  <h3 className="text-2xl font-medium">{p.name}</h3>
                  <p className="text-slate">{p.role}</p>
                  <p className="mt-3 leading-relaxed">{p.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="tecnologias" className="section border-t border-white/10 bg-abyss">
        <div className="wrap grid gap-12 lg:grid-cols-[.7fr_1fr] lg:gap-16">
          <div>
            <h2 className="title">Tecnologias</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-soft">Estas são as tecnologias em uso neste site. Em cada projeto, a escolha depende do problema, dos sistemas existentes e do orçamento.</p>
            <Link to="/central-de-confianca" className="link mt-6 text-gold">
              Como tratamos segurança e privacidade
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
          <dl className="border-t border-white/15">
            {technologies.map((t) => (
              <div key={t.area} className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[.6fr_1fr]">
                <dt className="text-soft">{t.area}</dt>
                <dd className="text-lg">{t.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
