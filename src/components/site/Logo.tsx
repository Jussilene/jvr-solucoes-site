import { useId } from "react"

/** Logo da JVR em vetor, com letras claras para uso sobre fundo escuro. */
export default function Logo({ className }: { className?: string }) {
  const id = useId()
  const blue = `${id}-blue`
  const gold = `${id}-gold`

  return (
    <svg viewBox="376 260 826 414" className={className} role="img" aria-label="JVR Soluções Inteligentes">
      <defs>
        <linearGradient id={blue} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a9bf0" />
          <stop offset="1" stopColor="#2c57ab" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e59c16" />
          <stop offset="1" stopColor="#ffd24d" />
        </linearGradient>
      </defs>
      <g fill={`url(#${blue})`}>
        <path d="M396 593Q455 578 508 531V667Q440 630 396 593Z" />
        <path d="M526 515L573 469V643L526 669Z" />
        <path d="M591 447Q625 408 650 362V555Q650 605 591 633Z" />
      </g>
      <g fill={`url(#${gold})`}>
        <path d="M405 487q0-7 7-7h36q7 0 7 7v32q-24 24-50 27z" />
        <path d="M484 437q0-7 7-7h43l-50 60z" />
        <path d="M387 530Q384 559 404 559Q490 530 621 312L591 298L671 265V352L650 332Q520 555 400 579Q370 580 387 530Z" />
      </g>
      <g fill="#fff">
        <path d="M753 369h38v108c0 44-24 66-65 66-16 0-29-4-38-10l8-27c7 3 15 5 24 5 22 0 33-12 33-36z" />
        <path d="M811 369h42l46 124 46-124h34l-61 172h-40z" />
        <path fillRule="evenodd" d="M1000 369h64c44 0 67 22 67 54 0 26-11 42-31 50l51 68h-43l-46-62h-24v62h-38zM1038 398v52h26c19 0 29-10 29-26s-10-26-29-26z" />
      </g>
      <text x="684" y="627" fontSize="55" textLength="511" lengthAdjust="spacingAndGlyphs" fill="#f5b83d" fontFamily="Instrument Sans, sans-serif">
        Soluções Inteligentes
      </text>
    </svg>
  )
}
