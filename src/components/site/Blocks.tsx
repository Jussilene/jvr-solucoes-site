import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import Mark from "@/components/site/Mark"
import { method } from "@/content/company"
import { segments } from "@/content/solutions"
import { contactLink } from "@/lib/contact"

/** As seis etapas, ligadas por uma linha que se completa com a rolagem. */
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const update = () => {
      const { top, height } = el.getBoundingClientRect()
      const p = still ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.82 - top) / (height + window.innerHeight * 0.22)))
      el.style.setProperty("--p", String(p))
      ;[...el.querySelectorAll("li")].forEach((li, i) => li.toggleAttribute("data-on", p >= i / method.length + 0.02))
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <section id="metodologia" className="section bg-navy text-white">
      <div className="wrap">
        <h2 className="title">Da primeira conversa à evolução da solução.</h2>
        <ol ref={ref} className="relative mt-14 grid gap-9 pl-9 lg:mt-24 lg:grid-cols-6 lg:gap-6 lg:pl-0 lg:pt-11">
          <div aria-hidden="true" role="presentation" className="absolute inset-y-2 left-[7px] w-px bg-white/20 lg:inset-x-0 lg:inset-y-auto lg:left-0 lg:top-[7px] lg:h-px lg:w-auto">
            <span className="block h-full w-full origin-top bg-gold [transform:scaleY(var(--p,0))] lg:origin-left lg:[transform:scaleX(var(--p,0))]" />
          </div>
          {method.map((step, i) => (
            <li key={step.title} className="group relative">
              <span aria-hidden="true" className="absolute -left-9 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[#5d7296] bg-navy transition-colors duration-500 group-data-[on]:border-gold group-data-[on]:bg-gold lg:-top-11 lg:left-0" />
              <p className="text-sm tabular-nums text-soft transition-colors duration-500 group-data-[on]:text-gold">0{i + 1}</p>
              <h3 className="mt-1 text-xl font-medium lg:mt-2">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Segments() {
  return (
    <section className="section bg-paper text-ink">
      <div className="wrap">
        <h2 className="title">Diferentes negócios. Diferentes desafios. Tecnologia sob medida.</h2>
        <p className="lead mt-6 text-slate">Estes são exemplos de aplicação possível em cada segmento, e não uma lista de clientes.</p>
        <dl className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-2">
          {segments.map((s) => (
            <div key={s.name} className="grid gap-1.5 border-t border-line py-6 sm:grid-cols-[.8fr_1fr] sm:gap-8">
              <dt className="text-xl font-medium leading-snug tracking-[-.01em]">{s.name}</dt>
              <dd className="leading-relaxed text-slate">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Convite final, com o símbolo da marca ao fundo. */
export function ContactBand({ necessidade, assunto }: { necessidade?: string; assunto?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#12305f] text-white">
      <Mark className="absolute -right-[12%] top-8 hidden w-[42rem] opacity-60 lg:block" />
      <div className="wrap relative py-20 lg:py-32">
        <h2 className="display max-w-2xl">Seu desafio. Nossa engenharia.</h2>
        <p className="lead mt-6 !max-w-xl text-[#d3e0f4]">Você não precisa conhecer a tecnologia ideal. Conte o que acontece hoje e nós avaliamos as possibilidades.</p>
        <Link to={contactLink({ necessidade, assunto })} className="btn btn-gold mt-9">
          Conte-nos seu desafio
          <ArrowRight className="go" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
