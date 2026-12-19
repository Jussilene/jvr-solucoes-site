import { useEffect, useRef, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"
import Logo from "@/components/site/Logo"
import { productSections } from "@/content/products"
import { groups, solutions } from "@/content/solutions"
import { cn } from "@/lib/utils"

type Entry = { to: string; label: string; text?: string }
type MenuItem = { to: string; label: string; all?: string; columns?: { title?: string; entries: Entry[] }[] }

const menu: MenuItem[] = [
  { to: "/", label: "Início" },
  {
    to: "/solucoes",
    label: "Soluções",
    all: "Ver todas as soluções",
    columns: groups.map((g) => ({
      title: g.title,
      entries: solutions.filter((s) => s.group === g.id).map((s) => ({ to: `/solucoes/${s.slug}`, label: s.name, text: s.summary })),
    })),
  },
  {
    to: "/produtos",
    label: "Produtos",
    all: "Ver todos os produtos",
    columns: productSections.map((section) => ({
      title: section.title,
      entries: section.items.map((p) => ({ to: `/produtos/${p.slug}`, label: p.name, text: p.category })),
    })),
  },
  { to: "/projetos", label: "Projetos" },
  { to: "/labs", label: "JVR Labs" },
  {
    to: "/empresa",
    label: "Empresa",
    all: "Conhecer a empresa",
    columns: [
      {
        entries: [
          { to: "/empresa#sobre", label: "Quem Somos", text: "A empresa e a forma de atuar" },
          { to: "/empresa#proposito", label: "Propósito", text: "Por que fazemos o que fazemos" },
          { to: "/empresa#missao", label: "Missão, Visão e Valores", text: "O que orienta nossas decisões" },
        ],
      },
      {
        entries: [
          { to: "/empresa#metodologia", label: "Metodologia", text: "As sete etapas de um projeto" },
          { to: "/empresa#tecnologias", label: "Tecnologias", text: "Ferramentas em uso e em estudo" },
          { to: "/central-de-confianca", label: "Segurança e Privacidade", text: "Central de Confiança da JVR" },
        ],
      },
    ],
  },
  { to: "/contato", label: "Contato" },
]

export default function Header() {
  const { pathname, hash } = useLocation()
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const close = () => {
    setMobile(false)
    setOpen(null)
  }

  const here = pathname + hash
  const [last, setLast] = useState(here)
  if (last !== here) {
    setLast(here)
    close()
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!mobile && !open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      const trigger = ref.current?.querySelector<HTMLElement>('[aria-expanded="true"]')
      setMobile(false)
      setOpen(null)
      trigger?.focus()
    }
    const onOutside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onOutside)
    document.addEventListener("focusin", onOutside)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onOutside)
      document.removeEventListener("focusin", onOutside)
    }
  }, [mobile, open])

  // A página não rola por trás do menu do celular.
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobile])

  const current = menu.find((m) => m.label === open && m.columns)
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to))

  return (
    <header
      ref={ref}
      onPointerLeave={(e) => e.pointerType === "mouse" && !mobile && setOpen(null)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b text-white transition-colors duration-300",
        mobile || open ? "border-white/10 bg-navy" : scrolled ? "border-white/10 bg-navy/90 backdrop-blur-md" : "border-transparent bg-navy/0",
      )}
    >
      <div className="wrap flex h-20 items-center justify-between gap-5">
        <Link to="/" onClick={close} aria-label="JVR Soluções Inteligentes, página inicial" className="shrink-0">
          <Logo className="h-14 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center lg:flex">
          <ul className="flex items-center">
            {menu.map((item) => (
              <li key={item.to} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.columns ? item.label : null)}>
                {item.columns ? (
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls="menu-painel"
                    onClick={() => setOpen((o) => (o === item.label ? null : item.label))}
                    className={cn("flex h-20 items-center gap-1 px-2.5 text-[15px] transition-colors hover:text-white xl:px-3.5", isActive(item.to) ? "text-gold" : "text-[#cfdbee]")}
                  >
                    {item.label}
                    <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open === item.label && "rotate-180")} aria-hidden="true" />
                  </button>
                ) : (
                  <NavLink to={item.to} end={item.to === "/"} className={({ isActive: on }) => cn("flex h-20 items-center px-2.5 text-[15px] transition-colors hover:text-white xl:px-3.5", on ? "text-gold" : "text-[#cfdbee]")}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contato" className="btn btn-gold hidden !min-h-0 whitespace-nowrap !px-4 !py-2.5 text-[15px] sm:inline-flex">
            Conte-nos seu desafio
          </Link>
          <button
            type="button"
            className="-mr-2 grid h-12 w-12 place-items-center lg:hidden"
            aria-label={mobile ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobile}
            onClick={() => {
              setOpen(null)
              setMobile((m) => !m)
            }}
          >
            {mobile ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="menu-painel" className="absolute inset-x-0 top-full hidden lg:block">
        {current && !mobile && (
          <div className="drop border-b border-white/10 bg-navy/95 shadow-panel backdrop-blur-xl">
            <div className="wrap max-h-[calc(100dvh-5rem)] overflow-y-auto pb-9 pt-7">
              <div className={cn("grid gap-x-12", ["max-w-2xl grid-cols-1", "max-w-4xl grid-cols-2", "grid-cols-3"][Math.min(current.columns!.length, 3) - 1])}>
                {current.columns!.map((column, i) => (
                  <div key={column.title ?? i}>
                    {column.title && <p className="mb-2 text-sm text-soft">{column.title}</p>}
                    <ul>
                      {column.entries.map((entry) => (
                        <li key={entry.to} className="border-t border-white/10">
                          <Link to={entry.to} onClick={close} className="group block py-3.5">
                            <span className="font-medium transition-colors group-hover:text-gold">{entry.label}</span>
                            {entry.text && current.to !== "/solucoes" && <span className="mt-0.5 block text-sm leading-snug text-soft">{entry.text}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link to={current.to} onClick={close} className="link mt-5 text-gold">{current.all}</Link>
            </div>
          </div>
        )}
      </div>

      {mobile && (
        <nav aria-label="Principal" className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-navy px-5 pb-10 sm:px-8 lg:hidden">
          <ul>
            {menu.map((item) => (
              <li key={item.to} className="border-b border-white/10">
                {item.columns ? (
                  <>
                    <button type="button" aria-expanded={open === item.label} onClick={() => setOpen((o) => (o === item.label ? null : item.label))} className="flex w-full items-center justify-between py-4 text-left text-xl font-medium">
                      {item.label}
                      <ChevronDown className={cn("h-5 w-5 transition-transform", open === item.label && "rotate-180")} aria-hidden="true" />
                    </button>
                    {open === item.label && (
                      <ul className="pb-4">
                        <li><Link to={item.to} onClick={close} className="block py-2.5 text-gold">{item.all}</Link></li>
                        {item.columns.flatMap((c) => c.entries).map((entry) => (
                          <li key={entry.to}><Link to={entry.to} onClick={close} className="block py-2.5 text-[#cfdbee]">{entry.label}</Link></li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink to={item.to} end={item.to === "/"} onClick={close} className={({ isActive: on }) => cn("block py-4 text-xl font-medium", on && "text-gold")}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <Link to="/contato" onClick={close} className="btn btn-gold mt-8 w-full">Conte-nos seu desafio</Link>
        </nav>
      )}
    </header>
  )
}
