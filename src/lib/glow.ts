import type { PointerEvent } from "react"

/** Use em onPointerMove de um grupo de cartões: a luz e a perspectiva acompanham o mouse. */
export function followPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return
  const card = (e.target as Element).closest<HTMLElement>(".card")
  if (!card) return
  const box = card.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width
  const y = (e.clientY - box.top) / box.height
  card.style.setProperty("--mx", `${x * 100}%`)
  card.style.setProperty("--my", `${y * 100}%`)
  card.style.setProperty("--rx", `${(0.5 - y) * 3}deg`)
  card.style.setProperty("--ry", `${(x - 0.5) * 3}deg`)
}
