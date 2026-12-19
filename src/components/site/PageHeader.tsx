import type { ReactNode } from "react"
import Scene from "@/components/site/Scene"
import { cn } from "@/lib/utils"

type Props = {
  title: string
  /** Enquadramento da peça em 3D (0 a 3). Sem valor, a abertura é só tipográfica. */
  stage?: number
  /** Elemento acima do título, como o caminho até a página. */
  before?: ReactNode
  children?: ReactNode
}

/** Abertura das páginas internas. */
export default function PageHeader({ title, stage, before, children }: Props) {
  const scene = stage !== undefined
  return (
    <section data-scene-root className={cn("relative overflow-hidden bg-navy text-white", !scene && "grid-bg")}>
      {/* A chave recria o canvas: um contexto 3D encerrado não pode ser reaproveitado ao trocar de página. */}
      {scene && <Scene key={stage} stage={stage} className="absolute inset-0 hidden lg:block" />}
      <div className={cn("wrap relative flex flex-col justify-center pb-16 pt-32", scene ? "lg:min-h-[680px] lg:pb-20" : "lg:pb-24 lg:pt-44")}>
        <div data-scene-text className={cn(scene ? "max-w-2xl lg:w-[52%]" : "max-w-4xl")}>
          {before && <div className="mb-6 text-soft">{before}</div>}
          <h1 className="display">{title}</h1>
          {children && <div className="lead mt-6 text-soft">{children}</div>}
        </div>
      </div>
    </section>
  )
}
