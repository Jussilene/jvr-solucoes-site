import { ContactBand } from "@/components/site/Blocks"
import PageHeader from "@/components/site/PageHeader"
import ProductGrid from "@/components/site/ProductGrid"

export default function Produtos() {
  return (
    <>
      <PageHeader title="JVR Products" stage={2}>
        Soluções próprias da JVR, criadas a partir de problemas concretos da rotina financeira e fiscal das empresas brasileiras.
      </PageHeader>
      <section className="section border-t border-white/10 bg-abyss">
        <div className="wrap">
          <h2 className="title mb-12 lg:mb-16">Conheça cada solução e experimente a demonstração.</h2>
          <ProductGrid />
        </div>
      </section>
      <ContactBand necessidade="Interesse em produto próprio" />
    </>
  )
}
