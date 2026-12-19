type Point = [number, number]

/** Símbolo da JVR numa área de 600 x 600: base das versões em 3D e em vetor. */
export const bars: { title: string[]; detail: string[]; from: Point; ctrl: Point; to: Point }[] = [
  { title: ["Software"], detail: ["Sistemas, dados", "e integrações"], from: [30, 436], ctrl: [115, 432], to: [200, 398] },
  { title: ["Automação", "e IA"], detail: ["Processos, agentes", "e documentos"], from: [215, 392], ctrl: [305, 355], to: [385, 292] },
  { title: ["Inovação", "digital"], detail: ["MVPs, produtos", "e experiências"], from: [400, 282], ctrl: [498, 212], to: [570, 112] },
]

export const arrow = {
  start: [8, 404] as Point,
  upper: { ctrl: [320, 350] as Point, to: [529, 84] as Point },
  lower: { ctrl: [330, 390] as Point, to: [555, 103] as Point },
  head: [[579, 120], [583, 42], [507, 68]] as Point[],
  end: [8, 384] as Point,
}
