import ContactBand from "@/components/site/ContactBand"
import PageHeader from "@/components/site/PageHeader"
import ProductGrid from "@/components/site/ProductGrid"
import { productSections } from "@/content/products"

export default function Produtos() {
  return (
    <>
      <PageHeader title="Produtos JVR" stage={2}>
        Soluções próprias, criadas a partir de problemas concretos da rotina financeira e fiscal das empresas brasileiras.
      </PageHeader>
      {productSections.map((s) => (
        <section key={s.id} id={s.id} className="ambient-deep section border-t border-white/10">
          <div className="wrap">
            <h2 className="title">{s.title}</h2>
            <p className="lead mb-12 mt-5 text-soft lg:mb-16">{s.text}</p>
            <ProductGrid items={s.items} />
          </div>
        </section>
      ))}
      <ContactBand necessidade="Outra necessidade" assunto="Produtos JVR" />
    </>
  )
}
