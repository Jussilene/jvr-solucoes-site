import { useEffect, useRef, type ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import Scene from "@/components/site/Scene"
import { groups, solutions } from "@/content/solutions"

const STAGES = groups.length + 1

/** As etapas ficam sobrepostas: só o texto visível recebe cliques (veja pointerEvents abaixo). */
function Stage({ order, children }: { order: string; children: ReactNode }) {
  return (
    <section className={`wrap ${order} pb-10 pt-12 first-of-type:pt-28 pin:pointer-events-none pin:absolute pin:inset-0 pin:flex pin:items-start pin:pb-0 pin:pt-[6.5rem] lg:pin:items-center lg:pin:pt-20`}>
      <div data-scene-text className="max-w-xl lg:w-[50%] lg:max-w-[40.5rem]">
        <div data-stage>{children}</div>
      </div>
    </section>
  )
}

/**
 * Abertura do site. Em telas altas, o quadro fica fixo e a rolagem leva a câmera de uma barra à outra.
 * Em telas baixas ou com muito zoom, vira uma sequência comum de blocos.
 */
export default function Story() {
  const rootRef = useRef<HTMLDivElement>(null)
  const progress = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const texts = [...root.querySelectorAll<HTMLElement>("[data-stage]")]
    const pinned = window.matchMedia("(min-height: 680px)")

    const update = () => {
      if (!pinned.matches) {
        progress.current = 0
        texts.forEach((el) => el.removeAttribute("style"))
        return
      }
      const rect = root.getBoundingClientRect()
      const range = rect.height - window.innerHeight
      progress.current = Math.min(STAGES - 1, Math.max(0, (-rect.top / range) * (STAGES - 1)))
      texts.forEach((el, i) => {
        const distance = i - progress.current
        const opacity = Math.min(1, Math.max(0, 1.9 - Math.abs(distance) * 4))
        el.style.opacity = String(opacity)
        el.style.transform = `translateY(${distance * 60}px)`
        el.style.pointerEvents = opacity > 0.5 ? "auto" : "none"
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  /** Quem navega pelo teclado é levado até a etapa do link em foco. */
  const reveal = (target: HTMLElement) => {
    const root = rootRef.current
    const stages = [...(root?.querySelectorAll("[data-stage]") ?? [])]
    const index = stages.findIndex((el) => el.contains(target))
    if (!root || index < 0 || Math.abs(progress.current - index) < 0.3 || !window.matchMedia("(min-height: 680px)").matches) return
    window.scrollTo(0, root.offsetTop + ((root.offsetHeight - window.innerHeight) * index) / (STAGES - 1))
  }

  return (
    <div ref={rootRef} id="story" data-scene-root onFocus={(e) => reveal(e.target)} className="relative bg-navy pin:h-[440svh]">
      <div className="flex flex-col pin:sticky pin:top-0 pin:block pin:h-[100svh] pin:overflow-hidden">
        <Scene progress={progress} className="relative order-2 h-80 w-full pin:absolute pin:inset-0 pin:h-auto" />

        <Stage order="order-1">
          <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[.1em] text-gold sm:text-[13px]">
            Engenharia de software • Inteligência artificial • Inovação
          </p>
          <h1 className="display mt-3 lg:mt-6">Grandes desafios. Soluções inteligentes.</h1>
          <p className="mt-4 max-w-lg text-[1.02rem] leading-relaxed text-soft lg:mt-7 lg:text-xl lg:leading-relaxed">
            Desenvolvemos sistemas, automações e soluções de inteligência artificial sob medida para transformar a maneira como empresas operam, crescem e inovam.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 lg:mt-9">
            <Link to="/contato" className="btn btn-gold">Conte-nos seu desafio</Link>
            <Link to="/solucoes" className="link px-1 py-3 text-white lg:px-3">
              Explore nossas soluções
              <ArrowRight className="go" aria-hidden="true" />
            </Link>
          </div>
          <p aria-hidden="true" className="mt-14 hidden items-center gap-4 text-sm text-soft lg:pin:flex">
            <span className="hint block h-9 w-px origin-top bg-gold" />
            Role para conhecer
          </p>
        </Stage>

        {groups.map((group) => (
          <Stage key={group.id} order="order-3">
            <h2 className="display">{group.title}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-soft lg:mt-6 lg:text-xl">{group.text}</p>
            <ul className="mt-5 border-t border-white/15 lg:mt-9">
              {solutions.filter((s) => s.opening && s.group === group.id).map((s) => (
                <li key={s.slug} className="border-b border-white/15">
                  <Link to={`/solucoes/${s.slug}`} className="group flex items-center justify-between gap-4 py-3 font-medium transition-colors hover:text-gold lg:py-4 lg:text-lg">
                    {s.name}
                    <ArrowRight className="go h-4 w-4 shrink-0 text-gold transition-transform" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Stage>
        ))}
      </div>
    </div>
  )
}
