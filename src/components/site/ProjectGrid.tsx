import { Link } from "react-router-dom"
import { projects, type Project } from "@/content/projects"
import { cn } from "@/lib/utils"

export default function ProjectGrid({ items = projects }: { items?: Project[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {items.map((p, i) => (
        <li key={p.slug} className={cn("rise", i % 2 === 1 && "md:mt-20", items.length % 2 === 1 && i === items.length - 1 && "md:col-span-2")}>
          <Link to={`/projetos/${p.slug}`} className="group block">
            {p.image && (
              <span className="block overflow-hidden rounded-xl border border-white/15 bg-surface">
                <img src={p.image} alt={`Tela do projeto ${p.name}`} width="1200" height="750" loading="lazy" className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none" />
              </span>
            )}
            <span className="mt-5 block text-soft">{p.kind}</span>
            <h3 className="mt-1 text-2xl font-medium tracking-[-.02em] underline-offset-4 group-hover:underline lg:text-3xl">{p.name}</h3>
            <span className="mt-2 block leading-relaxed text-soft">{p.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
