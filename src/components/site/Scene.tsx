import { useEffect, useRef, useState, type RefObject } from "react"
import Mark from "@/components/site/Mark"
import { cn } from "@/lib/utils"

/**
 * Área livre para a peça: ao lado dos textos em telas largas, abaixo deles nas demais.
 * Os textos são os elementos [data-scene-text] dentro do mesmo [data-scene-root].
 */
function freeRegion(canvas: HTMLCanvasElement, width: number, height: number) {
  const gap = width < 640 ? 16 : 32
  const own = canvas.getBoundingClientRect()
  const texts = [...(canvas.closest("[data-scene-root]")?.querySelectorAll("[data-scene-text]") ?? [])]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.bottom > own.top && r.top < own.bottom)
  const region = { x: gap, y: gap, width: width - 2 * gap, height: height - 2.5 * gap }
  if (!texts.length) return region
  const beside = width >= 1024
  const left = beside ? Math.max(...texts.map((r) => r.right)) - own.left + gap : gap
  const top = beside ? 112 : Math.max(...texts.map((r) => r.bottom)) - own.top + gap
  // Sobra embaixo para o reflexo no piso.
  const floor = beside ? height * 0.13 : Math.min(48, height * 0.06)
  return { x: left, y: top, width: Math.max(60, width - left - gap * 1.5), height: Math.max(60, height - top - floor) }
}

type SceneProps = {
  /** Enquadramento fixo: 0 visão geral, 1 a 3 cada barra. */
  stage?: number
  /** Posição da rolagem, quando a cena acompanha a narrativa da página. */
  progress?: RefObject<number>
  className?: string
}

/** Símbolo da JVR em 3D. O código 3D só é baixado quando a cena aparece na tela. */
export default function Scene({ stage = 0, progress, className }: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let requested = false
    let visible = false
    let scene: ReturnType<typeof import("@/lib/scene").createScene> | undefined

    const resize = new ResizeObserver(() => scene?.resize(canvas.clientWidth, canvas.clientHeight))

    const load = async () => {
      try {
        const [{ createScene }] = await Promise.all([import("@/lib/scene"), document.fonts.load('600 64px "Instrument Sans"')])
        if (cancelled) return
        scene = createScene({
          canvas,
          getProgress: () => progress?.current ?? stage,
          getRegion: (w, h) => freeRegion(canvas, w, h),
          reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => setState("ready"),
        })
        resize.observe(canvas)
        scene.setRunning(visible)
      } catch {
        if (!cancelled) setState("failed")
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !requested) {
        requested = true
        void load()
      }
      scene?.setRunning(visible)
    })
    observer.observe(canvas)

    return () => {
      cancelled = true
      observer.disconnect()
      resize.disconnect()
      scene?.dispose()
    }
  }, [stage, progress])

  return (
    <div
      role="img"
      aria-label="Símbolo da JVR: três barras em crescimento, Software, Automação e IA e Inovação digital, com a seta dourada subindo sobre elas"
      data-scene={state}
      className={className}
    >
      {state === "failed" ? (
        <Mark labels className={cn("absolute bottom-0 right-4 h-[38%] w-auto lg:right-[5%] lg:h-[72%]")} />
      ) : (
        <canvas ref={canvasRef} className={cn("h-full w-full transition-opacity duration-500", state === "loading" && "opacity-0")} />
      )}
    </div>
  )
}
