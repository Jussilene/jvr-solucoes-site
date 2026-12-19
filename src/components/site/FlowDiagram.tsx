import type { Solution } from "@/content/solutions"

/** Três linhas que convergem (ou divergem) entre os blocos, com a informação em movimento. */
function Wires({ out = false }: { out?: boolean }) {
  return (
    <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full" fill="none">
      {[50, 150, 250].map((y, i) => {
        const d = out ? `M0 150C55 150 45 ${y} 100 ${y}` : `M0 ${y}C55 ${y} 45 150 100 150`
        return (
          <g key={y}>
            <path d={d} stroke="#5599EE" strokeOpacity=".38" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d={d} stroke="#F4B73D" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="flow-pulse" style={{ animationDelay: `${i * -0.9 - (out ? 1.4 : 0)}s` }} />
          </g>
        )
      })}
    </svg>
  )
}

function Nodes({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-rows-3">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="grid min-h-14 w-full place-items-center rounded-lg border border-white/15 bg-navy px-2 py-2 text-center text-[13px] leading-tight text-[#dbe5f5] sm:min-h-16 sm:text-[15px]">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** De onde a informação vem, o que a solução faz com ela e onde ela chega. */
export default function FlowDiagram({ flow }: { flow: Solution["flow"] }) {
  return (
    <div role="group" aria-label={`Fluxo: ${flow.from.join(", ")}. Passa por ${flow.core}. Resulta em ${flow.to.join(", ")}.`} className="grid h-64 w-full grid-cols-[1fr_.4fr_auto_.4fr_1fr] sm:h-80">
      <Nodes items={flow.from} />
      <Wires />
      <p className="self-center rounded-xl border border-gold/70 bg-surface px-2.5 py-7 text-center text-sm font-medium text-white sm:min-w-32 sm:px-5 sm:py-10 sm:text-lg">{flow.core}</p>
      <Wires out />
      <Nodes items={flow.to} />
    </div>
  )
}
