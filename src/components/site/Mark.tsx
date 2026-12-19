import { useId } from "react"
import { arrow, bars } from "@/content/mark"

const p = (points: number[]) => points.join(" ")
const arrowPath = `M${p(arrow.start)}Q${p(arrow.lower.ctrl)} ${p(arrow.lower.to)}${arrow.head.map((h) => `L${p(h)}`).join("")}L${p(arrow.upper.to)}Q${p(arrow.upper.ctrl)} ${p(arrow.end)}Z`

/** Versão em vetor do símbolo: usada como fundo e quando o navegador não tem 3D. */
export default function Mark({ labels = false, className }: { labels?: boolean; className?: string }) {
  const id = useId()

  return (
    <svg viewBox="0 20 600 580" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-blue`} gradientUnits="userSpaceOnUse" x1="0" y1="95" x2="0" y2="600">
          <stop offset="0" stopColor="#4a9bf0" />
          <stop offset=".65" stopColor="#2a5fb8" />
          <stop offset="1" stopColor="#1e458f" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e59c16" />
          <stop offset="1" stopColor="#ffd24d" />
        </linearGradient>
      </defs>
      {bars.map(({ title, detail, from, ctrl, to }) => (
        <g key={title[0]}>
          <path d={`M${p(from)}Q${p(ctrl)} ${p(to)}V600H${from[0]}Z`} fill={`url(#${id}-blue)`} />
          {labels && (
            <>
              {title.map((line, i) => <text key={line} x={from[0] + 14} y={534 - (title.length - 1 - i) * 27} fill="#fff" fontSize="25" fontWeight="600">{line}</text>)}
              {detail.map((line, i) => <text key={line} x={from[0] + 14} y={562 + i * 20} fill="#e3eeff" fontSize="16">{line}</text>)}
            </>
          )}
        </g>
      ))}
      <path d={arrowPath} fill={`url(#${id}-gold)`} />
    </svg>
  )
}
