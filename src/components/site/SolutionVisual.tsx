import type { ComponentType, ReactNode } from "react"
import { AppWindow, ArrowRight, Bot, BrainCircuit, Cable, ChartColumn, Check, CircleHelp, Compass, FileSearch, Globe, MessagesSquare, Puzzle, Rocket, Sheet, TriangleAlert, Workflow, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const box = "rounded-md border border-white/15 bg-[#13264a]"
const note = "text-[#c3d1e6]"

function Panel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full max-w-sm overflow-hidden rounded-lg border border-white/20 bg-[#0e1d3a] shadow-panel", className)}>
      <p className={cn("border-b border-white/10 bg-white/[.04] px-3 py-1.5", note)}>{title}</p>
      {children}
    </div>
  )
}

/** Ligação animada entre dois pontos de uma área de 100 x 100. */
function Wires({ paths }: { paths: string[] }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 h-full w-full">
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#5599EE" strokeOpacity=".45" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d={d} stroke="#F4B73D" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="flow-pulse" style={{ animationDelay: `${i * -0.7}s` }} />
        </g>
      ))}
    </svg>
  )
}

const Reading = () => (
  <div className="flex w-full max-w-sm items-center gap-3">
    <div className="relative w-28 shrink-0 space-y-2 rounded-md bg-paper p-3 text-ink">
      <p className="font-medium">Contrato</p>
      {[100, 78, 92, 60, 84].map((w, i) => <div key={w} className={cn("h-1.5 rounded-sm", i === 1 || i === 3 ? "bg-gold" : "bg-[#c5d0e0]")} style={{ width: `${w}%` }} />)}
    </div>
    <div className="relative h-16 w-10 shrink-0"><Wires paths={["M0 30H100", "M0 70H100"]} /></div>
    <dl className={cn(box, "flex-1 divide-y divide-white/10")}>
      {[["Parte", "Empresa A"], ["Prazo", "12 meses"], ["Tema", "Serviços"]].map(([k, v]) => <div key={k} className="px-3 py-1.5"><dt className={note}>{k}</dt><dd className="font-medium">{v}</dd></div>)}
    </dl>
  </div>
)

const Agent = () => (
  <ol className="relative w-full max-w-[17rem] space-y-2 before:absolute before:bottom-4 before:left-[.8rem] before:top-4 before:w-px before:bg-azure">
    {["Recebe a solicitação", "Consulta o sistema", "Prepara a resposta", "Aguarda aprovação"].map((t, i) => (
      <li key={t} className="relative flex items-center gap-3">
        <span className={cn("grid h-[1.65rem] w-[1.65rem] shrink-0 place-items-center rounded-full", i < 3 ? "bg-azure text-ink" : "bg-gold text-ink")}>{i < 3 ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <CircleHelp className="h-4 w-4" />}</span>
        <span className={cn(box, "flex-1 px-3 py-1.5", i === 3 && "border-gold/70")}>{t}</span>
      </li>
    ))}
  </ol>
)

const Pipeline = () => (
  <div className="relative h-36 w-full max-w-sm">
    <Wires paths={["M16 50H50", "M50 50C64 50 66 16 84 16", "M50 50C64 50 66 84 84 84"]} />
    {[["Novo arquivo", "left-0 top-1/2 -translate-y-1/2"], ["Regra", "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-gold/70"], ["Relatório", "right-0 top-1"], ["Alerta", "bottom-1 right-0"]].map(([t, at]) => <span key={t} className={cn(box, "absolute px-3 py-2 font-medium", at)}>{t}</span>)}
  </div>
)

const Chat = () => (
  <div className="w-full max-w-[19rem] space-y-2">
    <p className={cn(box, "w-fit max-w-[85%] rounded-bl-none px-3 py-2")}>Sou o assistente virtual. Como posso ajudar?</p>
    <p className="ml-auto w-fit max-w-[85%] rounded-md rounded-br-none bg-cobalt px-3 py-2">Qual é a situação do pedido 104?</p>
    <p className={cn(box, "w-fit max-w-[85%] rounded-bl-none px-3 py-2")}>Em separação. Quer falar com uma pessoa?</p>
  </div>
)

const Extension = () => (
  <Panel title="sistema.exemplo">
    <div className="grid grid-cols-[1.2fr_1fr]">
      <div className="space-y-2 p-3">
        {["Nome", "Documento", "Valor"].map((f, i) => <div key={f}><span className={note}>{f}</span><div className={cn("mt-0.5 h-5 rounded-sm border", i < 2 ? "border-gold/70 bg-gold/20" : "border-white/20")} /></div>)}
      </div>
      <div className="border-l border-white/10 bg-white/[.05] p-3">
        <p className="flex items-center gap-1.5 font-medium"><Puzzle className="h-3.5 w-3.5 text-gold" />Extensão</p>
        <p className={cn("mt-2", note)}>2 de 3 campos preenchidos</p>
        <p className="mt-3 rounded-sm bg-gold px-2 py-1.5 text-center font-medium text-ink">Preencher</p>
      </div>
    </div>
  </Panel>
)

const Hub = () => (
  <div className="relative h-40 w-full max-w-sm">
    <Wires paths={["M14 12C34 12 34 50 50 50", "M14 88C34 88 34 50 50 50", "M50 50C66 50 66 12 86 12", "M50 50C66 50 66 88 86 88"]} />
    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gold/80 bg-[#13264a] px-5 py-4 font-medium">API</span>
    {[["CRM", "left-0 top-0"], ["ERP", "bottom-0 left-0"], ["Atendimento", "right-0 top-0"], ["Banco de dados", "bottom-0 right-0"]].map(([t, at]) => <span key={t} className={cn(box, "absolute px-3 py-2", at)}>{t}</span>)}
  </div>
)

const bars = [38, 52, 46, 64, 58, 82]
const Dashboard = () => (
  <Panel title="Painel de atendimento">
    <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10">
      {[["Abertos", "24"], ["Resolvidos", "182"], ["Em atraso", "3"]].map(([k, v]) => <p key={k} className="px-3 py-2"><span className={note}>{k}</span><span className="block text-lg font-medium leading-tight">{v}</span></p>)}
    </div>
    <div className="px-3 pb-2 pt-2">
      <p className={note}>Resolvidos por mês</p>
      <div className="mt-1 flex h-16 items-end gap-2 border-b border-white/25">
        {bars.map((h, i) => <div key={h} className="flex-1 rounded-t bg-azure" style={{ height: `${h}%`, opacity: i === bars.length - 1 ? 1 : 0.6 }} />)}
      </div>
    </div>
  </Panel>
)

const Spreadsheet = () => (
  <Panel title="fx  =SOMA(C2:C4)">
    <table className="w-full text-left">
      <tbody>
        {[["Item", "Área", "Total"], ["Frete", "Operação", "1.240"], ["Licença", "TI", "380"], ["Material", "Compras", "960"], ["", "Soma", "2.580"]].map((r, i) => (
          <tr key={r.join()} className="divide-x divide-white/10 border-b border-white/10 last:border-0">
            {r.map((c, j) => <td key={j} className={cn("px-3 py-[.32rem]", j === 2 && i > 0 && "text-right tabular-nums", i === 0 && note, i === 4 && "bg-gold/15 font-medium")}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </Panel>
)

const System = () => (
  <Panel title="Gestão de contratos">
    <div className="grid grid-cols-[5.5rem_1fr]">
      <ul className={cn("space-y-1 border-r border-white/10 p-2", note)}>{["Contratos", "Clientes", "Tarefas", "Relatórios"].map((t, i) => <li key={t} className={cn("rounded-sm px-2 py-1", i === 0 && "bg-cobalt text-white")}>{t}</li>)}</ul>
      <ul className="space-y-1.5 p-3">{[["Contrato 21", "Em análise"], ["Contrato 22", "Aprovado"], ["Contrato 23", "Assinatura"]].map(([a, b]) => <li key={a} className={cn(box, "flex justify-between gap-2 px-2.5 py-2")}><span className="font-medium">{a}</span><span className={note}>{b}</span></li>)}</ul>
    </div>
  </Panel>
)

const Mvp = () => (
  <div className="flex w-full max-w-sm items-center justify-center gap-3">
    {[["Esboço", 0], ["Protótipo", 1], ["Versão 1", 2]].map(([t, n], i) => (
      <div key={t} className="contents">
        {i > 0 && <ArrowRight className="h-4 w-4 shrink-0 text-gold" />}
        <div className="text-center">
          <div className={cn("flex h-32 w-[4.6rem] flex-col gap-1.5 rounded-xl border p-2", n === 0 ? "border-dashed border-white/50" : n === 1 ? "border-azure bg-white/[.04]" : "border-white/25 bg-paper")}>
            <div className={cn("h-8 rounded", n === 0 ? "border border-dashed border-white/40" : n === 1 ? "border border-azure" : "bg-cobalt")} />
            {[1, 2, 3].map((l) => <div key={l} className={cn("h-2 rounded-sm", n === 0 ? "border border-dashed border-white/40" : n === 1 ? "bg-azure/50" : "bg-[#c5d0e0]")} />)}
            <div className={cn("mt-auto h-4 rounded", n === 0 ? "border border-dashed border-white/40" : n === 1 ? "border border-azure" : "bg-gold")} />
          </div>
          <p className="mt-2">{t}</p>
        </div>
      </div>
    ))}
  </div>
)

const Website = () => (
  <div className="relative w-full max-w-sm pb-3 pr-8">
    <Panel title="www.suaempresa.exemplo">
      <div className="grid grid-cols-2 gap-4 p-4">
        <div><p className="text-base font-medium leading-tight">Uma marca bem apresentada</p><div className="mt-2 h-1.5 w-full rounded-sm bg-white/25" /><div className="mt-1.5 h-1.5 w-2/3 rounded-sm bg-white/25" /><div className="mt-3 h-5 w-16 rounded-sm bg-gold" /></div>
        <div className="rounded-md bg-gradient-to-br from-azure to-cobalt" />
      </div>
    </Panel>
    <div className="absolute bottom-0 right-0 h-28 w-16 rounded-lg border-2 border-white/40 bg-[#0e1d3a] p-1.5"><div className="h-10 rounded bg-gradient-to-br from-azure to-cobalt" /><div className="mt-2 h-1.5 rounded-sm bg-white/30" /><div className="mt-1.5 h-1.5 w-2/3 rounded-sm bg-white/30" /><div className="mt-2 h-3.5 rounded-sm bg-gold" /></div>
  </div>
)

const Audit = () => (
  <Panel title="Comparação de bases">
    <ul>
      {[["Registro 310", "1.480", "1.480"], ["Registro 311", "920", "290"], ["Registro 312", "2.050", "2.050"], ["Registro 313", "675", "Ausente"]].map(([a, b, c]) => (
        <li key={a} className={cn("grid grid-cols-[1.3fr_1fr_1fr_1rem] items-center gap-2 border-b border-white/10 px-3 py-[.45rem] last:border-0", b !== c && "bg-gold/10")}>
          <span>{a}</span><span className={cn("tabular-nums", note)}>{b}</span><span className={cn("tabular-nums", note)}>{c}</span>
          {b === c ? <Check className="h-3.5 w-3.5 text-azure" /> : <TriangleAlert className="h-3.5 w-3.5 text-gold" />}
        </li>
      ))}
    </ul>
  </Panel>
)

const Matrix = () => (
  <div className="w-full max-w-[19rem]">
    <div className="relative grid h-36 grid-cols-2 grid-rows-2 border-b border-l border-white/40">
      <div className="border-b border-r border-white/15 bg-gold/10 p-2 text-gold">Começar por aqui</div><div className="border-b border-white/15 p-2">Planejar</div>
      <div className="border-r border-white/15 p-2">Encaixar</div><div className="p-2">Reavaliar</div>
      {["left-[30%] top-[26%] bg-gold", "left-[14%] top-[30%] bg-gold", "left-[74%] top-[28%] bg-azure", "left-[36%] top-[78%] bg-azure", "left-[82%] top-[80%] bg-azure"].map((c) => <span key={c} className={cn("absolute h-2.5 w-2.5 rounded-full", c)} />)}
    </div>
    <p className={cn("mt-1.5 flex justify-between", note)}><span>Impacto por esforço</span><span>Mais esforço</span></p>
  </div>
)

const visuals: Record<string, { Icon: LucideIcon; Visual: ComponentType }> = {
  "engenharia-de-software": { Icon: AppWindow, Visual: System },
  "integracoes-e-apis": { Icon: Cable, Visual: Hub },
  "dados-e-business-intelligence": { Icon: ChartColumn, Visual: Dashboard },
  "analise-de-dados-e-auditoria": { Icon: FileSearch, Visual: Audit },
  "inteligencia-artificial": { Icon: BrainCircuit, Visual: Reading },
  "agentes-de-ia": { Icon: Bot, Visual: Agent },
  "automacao-de-processos": { Icon: Workflow, Visual: Pipeline },
  "bots-inteligentes": { Icon: MessagesSquare, Visual: Chat },
  "extensoes-de-navegador": { Icon: Puzzle, Visual: Extension },
  "planilhas-inteligentes": { Icon: Sheet, Visual: Spreadsheet },
  "mvps-e-produtos-digitais": { Icon: Rocket, Visual: Mvp },
  "sites-e-experiencias-digitais": { Icon: Globe, Visual: Website },
  "consultoria-e-diagnostico": { Icon: Compass, Visual: Matrix },
}

export function SolutionIcon({ slug, className }: { slug: string; className?: string }) {
  const { Icon } = visuals[slug]
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />
}

/** Ilustração de cada solução, sempre identificada como simulação. */
export default function SolutionVisual({ slug, className }: { slug: string; className?: string }) {
  const { Visual } = visuals[slug]
  return (
    <div className={cn("grid-bg relative grid min-h-[15.5rem] place-items-center overflow-hidden bg-[#0a1530] px-5 pb-9 pt-6 text-xs text-white", className)}>
      <div aria-hidden="true" className="grid w-full place-items-center"><Visual /></div>
      <p className="absolute bottom-2 right-3 text-xs text-soft">Simulação</p>
    </div>
  )
}
