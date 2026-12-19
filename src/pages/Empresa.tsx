import ContactBand from "@/components/site/ContactBand"
import PageHeader from "@/components/site/PageHeader"
import { Method, Strengths, TechMap, Trust } from "@/components/site/Sections"
import { about, commitment, leadership, mission, purpose, values, vision } from "@/content/company"

export default function Empresa() {
  return (
    <>
      <PageHeader title="Engenharia, inteligência artificial e visão de negócio." stage={0}>
        Uma empresa brasileira de tecnologia que parte do problema para chegar à solução.
      </PageHeader>

      <section id="sobre" className="section ambient">
        <div className="wrap grid gap-10 lg:grid-cols-[.5fr_1fr] lg:gap-16">
          <h2 className="title">Quem somos</h2>
          <div className="space-y-6 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="proposito" className="section ambient-deep">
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

      <Strengths />
      <Method />

      {leadership.length > 0 && (
        <section id="lideranca" className="section ambient">
          <div className="wrap">
            <h2 className="title">Liderança</h2>
            <ul className="mt-12 grid gap-12 md:grid-cols-2">
              {leadership.map((p) => (
                <li key={p.name}>
                  {p.photo && <img src={p.photo} alt={p.name} loading="lazy" className="mb-5 aspect-[4/3] w-full rounded-xl object-cover" />}
                  <h3 className="text-2xl font-medium">{p.name}</h3>
                  <p className="text-soft">{p.role}</p>
                  <p className="mt-3 leading-relaxed">{p.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <TechMap />
      <Trust />
      <ContactBand />
    </>
  )
}
