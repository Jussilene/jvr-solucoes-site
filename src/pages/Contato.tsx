import Contact from "@/components/site/Contact"
import PageHeader from "@/components/site/PageHeader"
import { faqs } from "@/content/company"

export default function Contato() {
  return (
    <>
      <PageHeader title="Qual desafio sua empresa precisa resolver?">
        Você não precisa conhecer a tecnologia ideal. Conte-nos sua necessidade e avaliaremos as possibilidades de construir uma solução adequada ao seu negócio.
      </PageHeader>
      <Contact />
      <section className="section bg-navy">
        <div className="wrap grid gap-10 lg:grid-cols-[.6fr_1fr] lg:gap-16">
          <h2 className="title">Perguntas frequentes</h2>
          <dl className="border-t border-white/15">
            {faqs.map(({ q, a }) => (
              <div key={q} className="border-b border-white/15 py-7">
                <dt className="text-xl font-medium">{q}</dt>
                <dd className="mt-2 max-w-2xl leading-relaxed text-soft">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
