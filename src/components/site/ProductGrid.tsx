import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { demos } from "@/content/labs"
import { products, type Product, type ProductStatus } from "@/content/products"
import { followPointer } from "@/lib/glow"
import { cn } from "@/lib/utils"

const look: Record<ProductStatus, string> = {
  "Disponível": "border-[#6fd6a4] text-[#a2ecc7]",
  "Em desenvolvimento": "border-azure text-[#cfe2ff]",
  "Demonstração": "border-gold text-gold",
  "Em breve": "border-soft text-soft",
}

export function StatusTag({ status }: { status: ProductStatus }) {
  return <span className={cn("w-fit whitespace-nowrap rounded border px-2 py-0.5 text-sm", look[status])}>{status}</span>
}

/** Trecho da demonstração do produto, com dados fictícios. */
function Preview({ product }: { product: Product }) {
  const demo = demos.find((d) => d.id === product.lab)
  if (demo?.kind !== "table") return null
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-t-lg border border-b-0 border-white/15 bg-navy text-[13px]">
      {demo.rows.slice(0, 4).map((r) => (
        <div key={r.item} className="grid grid-cols-[1fr_auto_.5rem] items-center gap-4 border-b border-white/10 px-4 py-3">
          <span>{r.item}</span>
          <span className="tabular-nums text-soft">{r.b}</span>
          <span className={cn("h-2 w-2 shrink-0 rounded-full", r.status === "ok" ? "bg-[#6fd6a4]" : r.status === "alert" ? "bg-gold" : "bg-azure")} />
        </div>
      ))}
    </div>
  )
}

/** Composição alternada: um cartão largo e um estreito por linha. */
export default function ProductGrid({ items = products }: { items?: Product[] }) {
  return (
    <div onPointerMove={followPointer} className="grid gap-5 lg:grid-cols-12">
      {items.map((p, i) => {
        const wide = i % 4 === 0 || i % 4 === 3
        return (
          <div key={p.slug} className={cn("rise", wide ? "lg:col-span-7" : "lg:col-span-5")}>
          <Link to={`/produtos/${p.slug}`} className="card group flex h-full flex-col overflow-hidden">
            <div className="flex-1 p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-soft">
                {p.category}
                <StatusTag status={p.status} />
              </div>
              <h3 className="mt-6 max-w-md text-2xl font-medium leading-tight tracking-[-.02em] sm:text-[1.75rem]">{p.name}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-soft">{p.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-medium text-gold">
                Conhecer produto
                <ArrowRight className="go h-4 w-4 transition-transform" aria-hidden="true" />
              </span>
            </div>
            <div className="px-6 sm:px-9"><Preview product={p} /></div>
          </Link>
          </div>
        )
      })}
    </div>
  )
}
