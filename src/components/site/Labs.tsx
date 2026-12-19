import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import { RotateCcw } from "lucide-react"
import { demos, type DocumentDemo, type LabDemo, type Status, type TableDemo } from "@/content/labs"
import { cn } from "@/lib/utils"

const statusLook: Record<Status, string> = {
  ok: "bg-[#174646] text-[#a2ecc7]",
  alert: "bg-[#4d3b16] text-[#ffd77e]",
  info: "bg-[#1d3f7d] text-[#cfe2ff]",
}

/** Avança um passo por vez enquanto a demonstração está visível. */
function useRun(total: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? total : 0))
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || done >= total) return
    const timer = setTimeout(() => setDone((n) => n + 1), 620)
    return () => clearTimeout(timer)
  }, [visible, done, total])

  return { ref, done, finished: done >= total, restart: () => setDone(0) }
}

function Frame({ title, status, children, onRestart, finished }: { title: string; status: string; children: ReactNode; onRestart: () => void; finished: boolean }) {
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - box.top) / box.height - 0.5) * -3}deg`)
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 4}deg`)
  }
  const reset = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx")
    e.currentTarget.style.removeProperty("--ry")
  }

  return (
    <div onPointerMove={tilt} onPointerLeave={reset}>
      <div className="tilt overflow-hidden rounded-xl border border-white/15 bg-surface text-white shadow-panel">
        <div className="flex min-h-[4.25rem] items-center justify-between gap-4 border-b border-white/15 px-5 py-3">
          <p className="font-medium">{title}</p>
          <div className="flex items-center gap-3 text-sm text-soft">
            <span className="tabular-nums">{status}</span>
            <button type="button" onClick={onRestart} disabled={!finished} aria-label="Executar de novo" title="Executar de novo" className="grid h-10 w-10 place-items-center rounded-md border border-white/20 text-white transition-colors hover:border-white/60 disabled:opacity-40">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

function TablePanel({ demo }: { demo: TableDemo }) {
  const { ref, done, finished, restart } = useRun(demo.rows.length)
  const [reviewed, setReviewed] = useState<string[]>([])
  const pending = demo.rows.filter((r) => r.status !== "ok" && !reviewed.includes(r.item)).length
  const [item, a, b] = demo.columns
  const grid = "sm:grid-cols-[1.3fr_1fr_1fr_8rem]"

  return (
    <div ref={ref} data-finished={finished}>
      <Frame
        title={demo.name}
        finished={finished}
        onRestart={() => {
          setReviewed([])
          restart()
        }}
        status={!finished ? `${done} de ${demo.rows.length} processados` : pending ? `${pending} para revisar` : "Revisão concluída"}
      >
        <div className={cn("hidden gap-x-6 px-5 py-3 text-sm text-soft sm:grid", grid)}>
          <span>{item}</span>
          <span className="text-right">{a}</span>
          <span className="text-right">{b}</span>
          <span>Situação</span>
        </div>
        <ul>
          {demo.rows.map((row, i) => {
            const ok = reviewed.includes(row.item)
            return (
              <li key={row.item} className={cn("relative grid min-h-14 grid-cols-2 items-center gap-x-6 gap-y-1 border-t border-white/10 px-5 py-2.5 text-sm", grid, i === done && "scan")}>
                <span className="font-medium">{row.item}</span>
                <span className="order-3 tabular-nums text-soft sm:order-none sm:text-right">{row.a}</span>
                <span className="order-4 text-right tabular-nums text-soft sm:order-none">{row.b}</span>
                {finished && row.status !== "ok" ? (
                  <button
                    type="button"
                    aria-pressed={ok}
                    aria-label={`${row.item}: ${row.label}. Marcar como revisado`}
                    onClick={() => setReviewed((list) => (ok ? list.filter((n) => n !== row.item) : [...list, row.item]))}
                    className={cn("min-h-8 justify-self-end whitespace-nowrap rounded px-2 text-[13px] font-medium ring-1 ring-current transition-colors sm:justify-self-start", statusLook[ok ? "ok" : row.status])}
                  >
                    {ok ? "Revisado" : row.label}
                  </button>
                ) : (
                  <span className={cn("justify-self-end whitespace-nowrap rounded px-2 py-0.5 text-[13px] font-medium sm:justify-self-start", i < done ? statusLook[row.status] : "text-soft")}>
                    {i < done ? row.label : i === done ? "Lendo" : "Na fila"}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </Frame>
    </div>
  )
}

function DocumentPanel({ demo }: { demo: DocumentDemo }) {
  const { ref, done, finished, restart } = useRun(demo.fields.length)
  return (
    <div ref={ref} data-finished={finished}>
      <Frame title={demo.name} finished={finished} onRestart={restart} status={finished ? "1 para revisar" : `${done} de ${demo.fields.length} campos`}>
        <div className="grid sm:grid-cols-[.9fr_1.1fr]">
          <div className="bg-[#0b1630] p-5 sm:p-8">
            <div className="rounded bg-paper p-5 text-ink shadow-panel">
              <p className="border-b border-line pb-3 text-sm font-semibold">Nota de serviço (exemplo)</p>
              <dl className="mt-3 space-y-2.5">
                {demo.fields.map((f, i) => (
                  <div key={f.key} className={cn("rounded-sm px-1.5 py-0.5 transition-colors duration-300", i < done ? "bg-[#dfeaf9]" : i === done && "bg-[#fde6b2]")}>
                    <dt className="text-xs text-slate">{f.name}</dt>
                    <dd className="text-sm font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <dl className="px-5 py-3 sm:py-6">
            {demo.fields.map((f, i) => (
              <div key={f.key} className="flex min-h-[3.6rem] items-center justify-between gap-4 border-b border-white/10 text-sm last:border-0">
                <dt className="text-soft">{f.name}</dt>
                <dd className="text-right font-medium">
                  {i < done ? f.value : <span className="font-normal text-soft">{i === done ? "Lendo" : "Na fila"}</span>}
                  {i < done && f.check && <span className={cn("ml-auto mt-1 block w-fit rounded px-2 py-0.5 text-[13px]", statusLook.alert)}>{f.check}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Frame>
    </div>
  )
}

/** Uma demonstração isolada, usada também nas páginas de produto. */
export function DemoPanel({ demo }: { demo: LabDemo }) {
  return (
    <figure>
      {demo.kind === "table" ? <TablePanel key={demo.id} demo={demo} /> : <DocumentPanel key={demo.id} demo={demo} />}
      <figcaption className="mt-5 text-sm text-soft">Simulação com dados fictícios. Nenhum documento é enviado ou processado.</figcaption>
    </figure>
  )
}

export default function Labs({ children }: { children?: ReactNode }) {
  const [active, setActive] = useState(0)
  const demo = demos[active]

  return (
    <div id="demonstracoes">
      <div role="group" aria-label="Demonstrações" className="flex flex-wrap gap-2">
        {demos.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn("min-h-11 rounded-md border px-4 py-2 text-left font-medium transition-colors", i === active ? "border-gold bg-gold text-ink" : "border-white/20 text-[#cfdbee] hover:border-white/60 hover:text-white")}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.75fr_1fr] lg:items-center lg:gap-16">
        <div className="lg:min-h-[30rem]"><DemoPanel demo={demo} /></div>
        <div aria-live="polite">
          <p className="text-2xl font-medium leading-snug tracking-[-.015em] lg:text-[1.75rem]">{demo.text}</p>
          <p className="mt-5 leading-relaxed text-soft">O sistema aponta o que precisa de atenção. A decisão continua com a equipe: clique em um item destacado para marcar a revisão.</p>
          {children}
        </div>
      </div>
    </div>
  )
}
