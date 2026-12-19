import { useState } from "react"
import { ArrowRight, Blocks, Briefcase, Building2, Code, Cog, Database, Factory, FileLock2, GraduationCap, Handshake, Headset, HeartPulse, Layers, LockKeyhole, PenTool, Rocket, Scale, Search, Server, ShieldCheck, ShoppingCart, Sparkles, TestTube2, TrendingUp, Truck, Wallet, Workflow, type LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { headline, method, pitch, promise, strengths, technologies } from "@/content/company"
import { problems } from "@/content/problems"
import { segments } from "@/content/solutions"
import { cn } from "@/lib/utils"

/** Apresentação institucional, logo depois da abertura. */
export function Intro() {
  return (
    <section id="jvr" className="ambient-deep section border-t border-white/10">
      <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
        <h2 className="display lg:!text-[5rem]">{headline}</h2>
        <div>
          <p className="text-xl leading-relaxed text-soft lg:text-[1.35rem] lg:leading-relaxed">{pitch}</p>
          <Link to="/empresa" className="link mt-6 text-gold">Conheça a JVR<ArrowRight className="go" aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="wrap mt-16 lg:mt-24">
        <div aria-hidden="true" className="wire h-px" />
        <p className="mt-7 max-w-5xl text-balance text-2xl font-medium leading-snug tracking-[-.02em] lg:text-4xl">{promise}</p>
      </div>
    </section>
  )
}

/** Cada linha liga a dor da empresa ao caminho tecnológico e ao ganho esperado. */
export function Problems() {
  return (
    <section id="problemas" className="ambient section">
      <div className="wrap">
        <h2 className="title">Reconhece algum destes desafios?</h2>
        <p className="lead mt-6 text-soft">A solução muda conforme a realidade de cada negócio. Estes são caminhos possíveis para problemas comuns.</p>
        <div aria-hidden="true" className="mt-14 hidden grid-cols-[1.15fr_4rem_1.25fr_4rem_.9fr_1.5rem] gap-5 pb-4 text-soft lg:grid">
          <span>O problema</span><span /><span>Um caminho</span><span /><span>O ganho esperado</span>
        </div>
        <ul className="mt-10 border-t border-white/15 lg:mt-0">
          {problems.map((p) => (
            <li key={p.pain} className="border-b border-white/15">
              <Link to={`/solucoes/${p.to}`} className="group grid gap-2 py-6 transition-colors hover:bg-white/[.04] lg:grid-cols-[1.15fr_4rem_1.25fr_4rem_.9fr_1.5rem] lg:items-center lg:gap-5 lg:py-5">
                <span className="text-xl font-medium leading-snug tracking-[-.01em]">{p.pain}</span>
                <span aria-hidden="true" className="wire hidden h-px origin-left scale-x-50 transition-transform duration-500 group-hover:scale-x-100 lg:block" />
                <span className="leading-snug text-[#d5e0f1]">{p.answer}</span>
                <span aria-hidden="true" className="wire hidden h-px origin-left scale-x-50 transition-transform delay-75 duration-500 group-hover:scale-x-100 lg:block" />
                <span className="leading-snug text-gold">{p.gain}</span>
                <ArrowRight className="go hidden h-4 w-4 text-gold transition-transform lg:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const methodIcons: LucideIcon[] = [Search, PenTool, Layers, Code, TestTube2, Rocket, TrendingUp]

/** Linha do tempo: no computador, escolher uma etapa mostra o que acontece nela. */
export function Method() {
  const [active, setActive] = useState(0)
  const step = method[active]

  return (
    <section id="metodologia" className="grid-bg section border-t border-white/10 bg-navy">
      <div className="wrap">
        <h2 className="title">Da primeira conversa à evolução da solução.</h2>

        <div className="mt-20 hidden lg:block">
          <div role="group" aria-label="Etapas da metodologia" className="relative grid grid-cols-7">
            <div aria-hidden="true" className="absolute inset-x-[7.14%] top-8 h-px bg-white/25">
              <div className="wire h-full origin-left transition-transform duration-500 ease-out" style={{ transform: `scaleX(${active / (method.length - 1)})` }} />
            </div>
            {method.map((m, i) => {
              const Icon = methodIcons[i]
              return (
                <button key={m.title} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group relative flex flex-col items-center gap-4">
                  <span className={cn("grid h-16 w-16 place-items-center rounded-full border transition-colors duration-300", i === active ? "border-gold bg-gold text-ink" : i < active ? "border-gold bg-[#1c2740] text-gold" : "border-white/30 bg-navy text-soft group-hover:border-white group-hover:text-white")}>
                    <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className={cn("text-[15px] font-medium xl:text-lg", i === active ? "text-white" : "text-soft group-hover:text-white")}>{m.title}</span>
                </button>
              )
            })}
          </div>
          <div aria-live="polite" className="glass mt-14 rounded-xl">
            <div key={step.title} className="swap grid grid-cols-[auto_1.4fr_1fr] items-center gap-14 p-12">
              <span className="text-7xl font-medium tabular-nums tracking-[-.05em] text-gold">{active + 1}</span>
              <p className="text-3xl font-medium leading-snug tracking-[-.02em]">{step.text}</p>
              <p className="border-l border-white/20 pl-10"><span className="text-soft">O que fica definido</span><span className="mt-1 block text-xl">{step.output}</span></p>
            </div>
          </div>
        </div>

        <ol className="relative mt-12 space-y-9 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-px before:bg-gradient-to-b before:from-azure before:to-gold lg:hidden">
          {method.map((m, i) => {
            const Icon = methodIcons[i]
            return (
              <li key={m.title} className="relative grid grid-cols-[3rem_1fr] gap-5">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold bg-navy text-gold"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <div><h3 className="text-xl font-medium">{i + 1}. {m.title}</h3><p className="mt-1.5 leading-relaxed text-soft">{m.text}</p><p className="mt-1.5">{m.output}</p></div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const segmentIcons: LucideIcon[] = [Scale, Wallet, ShoppingCart, Factory, Briefcase, HeartPulse, GraduationCap, Headset, Building2, Truck, Rocket, Code]

export function Segments() {
  return (
    <section id="segmentos" className="ambient-deep section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h2 className="title">Diferentes negócios. Tecnologia sob medida para cada um.</h2>
          <p className="text-lg leading-relaxed text-soft">Não trabalhamos para um único setor. Estes são exemplos de onde as soluções podem ser aplicadas, e não uma lista de clientes.</p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/15 grid-cols-2 bg-white/15 lg:mt-16 lg:grid-cols-4">
          {segments.map((s, i) => {
            const Icon = segmentIcons[i] ?? Building2
            return (
              <li key={s.name} className="bg-[#0b1530] p-5 sm:p-6 transition-colors duration-300 hover:bg-[#14284d] lg:p-7">
                <Icon className="h-6 w-6 text-azure" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-4 font-medium leading-snug sm:mt-5 sm:text-lg">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-soft sm:text-base">{s.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const techIcons: LucideIcon[] = [Code, Server, Sparkles, Workflow, Database, Cog, Blocks]

/** Tecnologias por área, separando o que está em uso comprovado. */
export function TechMap() {
  return (
    <section id="tecnologias" className="ambient section border-t border-white/10">
      <div className="wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="title">A tecnologia certa para cada problema.</h2>
          <p className="mt-6 text-lg leading-relaxed text-soft">A escolha depende do desafio, dos sistemas existentes e de quem vai manter a solução.</p>
          <ul className="mt-8 space-y-2">
            <li className="flex items-center gap-3"><span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />Em uso neste site</li>
            <li className="flex items-center gap-3"><span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-azure" />Em estudo ou adotada conforme o projeto</li>
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-soft">As marcas pertencem aos seus titulares. A menção não indica parceria.</p>
        </div>
        <dl className="relative before:absolute before:bottom-10 before:left-6 before:top-6 before:w-px before:bg-gradient-to-b before:from-gold before:via-azure before:to-azure/20">
          {technologies.map((t, i) => {
            const Icon = techIcons[i] ?? Cog
            return (
              <div key={t.area} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-9 last:pb-0">
                <span aria-hidden="true" className="row-span-2 grid h-12 w-12 place-items-center rounded-lg border border-white/25 bg-surface text-azure"><Icon className="h-5 w-5" strokeWidth={1.6} /></span>
                <dt className="pt-2.5 text-xl font-medium">{t.area}</dt>
                <dd className="col-start-2 mt-3 flex flex-wrap gap-2">
                  {t.inUse.map((n) => <span key={n} className="inline-flex items-center gap-2 rounded-md border border-gold/60 bg-gold/10 px-3 py-1.5"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />{n}<span className="sr-only"> (em uso)</span></span>)}
                  {t.other.map((n) => <span key={n} className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[.04] px-3 py-1.5 text-[#d5e0f1]"><span aria-hidden="true" className="h-2 w-2 rounded-full border border-azure" />{n}</span>)}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

export function Strengths() {
  return (
    <section id="diferenciais" className="section border-t border-white/10 bg-navy">
      <div className="wrap">
        <h2 className="title">O que você encontra ao trabalhar com a JVR</h2>
        <dl className="mt-12 grid gap-x-16 md:grid-cols-2 lg:mt-16">
          {strengths.map((s) => (
            <div key={s.title} className="group border-t border-white/15 py-7">
              <div aria-hidden="true" className="wire -mt-[1.8rem] mb-7 h-0.5 w-16 transition-[width] duration-500 group-hover:w-full" />
              <dt className="text-2xl font-medium leading-snug tracking-[-.015em]">{s.title}</dt>
              <dd className="mt-2 max-w-lg text-lg leading-relaxed text-soft">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const commitments: { Icon: LucideIcon; title: string; text: string; to: string }[] = [
  { Icon: ShieldCheck, title: "Segurança da informação", text: "O que já está em prática e o que é definido em cada projeto.", to: "/seguranca" },
  { Icon: LockKeyhole, title: "Privacidade", text: "Quais dados recebemos, por que e como exercer seus direitos.", to: "/privacidade" },
  { Icon: FileLock2, title: "Confidencialidade", text: "Informações do cliente usadas para a finalidade combinada.", to: "/confidencialidade" },
  { Icon: Handshake, title: "Clareza contratual", text: "Escopo, prazos e responsabilidades definidos por escrito.", to: "/contratacao" },
]

export function Trust() {
  return (
    <section id="confianca" className="ambient-deep section">
      <div className="wrap">
        <div className="glass grid gap-10 rounded-2xl p-7 sm:p-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:p-16">
          <div>
            <ShieldCheck className="h-12 w-12 text-gold" strokeWidth={1.3} aria-hidden="true" />
            <h2 className="mt-7 text-3xl font-medium leading-tight tracking-[-.025em] lg:text-[2.6rem]">Confiança se constrói com clareza.</h2>
            <p className="mt-5 text-lg leading-relaxed text-soft">Na Central de Confiança você vê o que já está em prática, o que depende do contrato e o que ainda está planejado.</p>
            <Link to="/central-de-confianca" className="btn btn-outline mt-8">Abrir Central de Confiança</Link>
          </div>
          <ul className="border-t border-white/15">
            {commitments.map(({ Icon, title, text, to }) => (
              <li key={to} className="border-b border-white/15">
                <Link to={to} className="group grid grid-cols-[1.75rem_1fr_auto] items-center gap-5 py-5">
                  <Icon className="h-6 w-6 text-azure" strokeWidth={1.6} aria-hidden="true" />
                  <span><span className="block text-lg font-medium transition-colors group-hover:text-gold">{title}</span><span className="mt-0.5 block leading-snug text-soft">{text}</span></span>
                  <ArrowRight className="go h-4 w-4 text-gold transition-transform" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
