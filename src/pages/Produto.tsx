import { Link, useParams } from "react-router-dom"
import { ContactBand } from "@/components/site/Blocks"
import { DemoPanel } from "@/components/site/Labs"
import PageHeader from "@/components/site/PageHeader"
import { StatusTag } from "@/components/site/ProductGrid"
import { demos } from "@/content/labs"
import { products } from "@/content/products"
import { contactLink } from "@/lib/contact"
import NaoEncontrada from "@/pages/NaoEncontrada"

const interest = "Interesse em produto próprio"

export default function Produto() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)
  if (!product) return <NaoEncontrada />
  const demo = demos.find((d) => d.id === product.lab)

  return (
    <>
      <PageHeader title={product.name} before={<><Link to="/produtos" className="link">Produtos</Link><span aria-hidden="true"> / </span>{product.category}</>}>
        {product.logo && <img src={product.logo} alt="" className="mb-6 h-14 w-auto" />}
        <p>{product.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-base">
          <Link to={contactLink({ necessidade: interest, assunto: product.name })} className="btn btn-gold">Tenho interesse</Link>
          {product.officialUrl && <a href={product.officialUrl} target="_blank" rel="noreferrer" className="btn btn-outline">Acessar produto</a>}
          {product.demoUrl && <a href={product.demoUrl} target="_blank" rel="noreferrer" className="btn btn-outline">Abrir demonstração</a>}
          <StatusTag status={product.status} />
        </div>
      </PageHeader>

      {demo && (
        <section className="section overflow-hidden border-t border-white/10 bg-abyss">
          <div className="wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:gap-20">
            <div>
              <h2 className="title">Veja a ideia em funcionamento</h2>
              <p className="lead mt-6 text-soft">{demo.text}</p>
            </div>
            <DemoPanel demo={demo} />
          </div>
        </section>
      )}

      <section className="section bg-paper text-ink">
        <div className="wrap">
          <h2 className="title">{product.problem}</h2>
          <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="text-2xl font-medium">Funcionalidades previstas</h3>
              <ul className="mt-5 border-t border-line text-lg">{product.features.map((f) => <li key={f} className="border-b border-line py-4">{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-2xl font-medium">Benefícios esperados</h3>
              <ul className="mt-5 border-t border-line text-lg">{product.benefits.map((b) => <li key={b} className="border-b border-line py-4">{b}</li>)}</ul>
            </div>
          </div>
          {product.technologies && <p className="mt-12 text-lg text-slate">Tecnologias: {product.technologies.join(", ")}.</p>}
          {product.screenshots && (
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {product.screenshots.map((s) => <img key={s.src} {...s} loading="lazy" className="w-full rounded-xl border border-line" />)}
            </div>
          )}
        </div>
      </section>
      <ContactBand necessidade={interest} assunto={product.name} />
    </>
  )
}
