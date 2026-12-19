import * as THREE from "three"
import { arrow, bars } from "@/content/mark"

const NAVY = 0x0d1933
const DEPTH = 1.1
const FRONT = DEPTH / 2 + 0.05
/** Quanto a barra em destaque avança na direção de quem olha. */
const ADVANCE = 0.75
const LANES = 7
const PULSES = 3
const FLOOR_PULSES = 16

/** Giro e altura da câmera: visão geral e uma posição para cada barra. A distância é calculada. */
const poses = [
  { az: -0.46, el: 0.15 },
  { az: -0.16, el: 0.11 },
  { az: -0.4, el: 0.2 },
  { az: -0.74, el: 0.1 },
]

const px = (x: number) => (x - 300) / 100
const py = (y: number) => (600 - y) / 100
const clamp = THREE.MathUtils.clamp
const lerp = THREE.MathUtils.lerp
const easeOut = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 3

function canvasTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas")
  c.width = width
  c.height = height
  draw(c.getContext("2d")!)
  const texture = new THREE.CanvasTexture(c)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Nome e apoio de cada barra, alinhados pela base. */
const labelTexture = (title: string[], detail: string[]) =>
  canvasTexture(700, 700, (g) => {
    let y = 670 - (detail.length - 1) * 64
    g.fillStyle = "#c9dcfa"
    g.font = '500 52px "Instrument Sans", sans-serif'
    detail.forEach((line, i) => g.fillText(line, 0, y + i * 64, 700))
    g.fillStyle = "#fff"
    g.font = '600 100px "Instrument Sans", sans-serif'
    y -= 92
    ;[...title].reverse().forEach((line, i) => g.fillText(line, 0, y - i * 104, 700))
  })

/** Malha do piso, que some suavemente antes das bordas. */
const gridTexture = () =>
  canvasTexture(1024, 1024, (g) => {
    g.strokeStyle = "#5599ee"
    g.lineWidth = 1.5
    for (let i = 0; i <= 24; i++) {
      const p = (i * 1024) / 24
      g.beginPath()
      g.moveTo(p, 0)
      g.lineTo(p, 1024)
      g.moveTo(0, p)
      g.lineTo(1024, p)
      g.stroke()
    }
    g.globalCompositeOperation = "destination-in"
    const fade = g.createRadialGradient(512, 512, 120, 512, 512, 500)
    fade.addColorStop(0, "rgba(0,0,0,.42)")
    fade.addColorStop(1, "rgba(0,0,0,0)")
    g.fillStyle = fade
    g.fillRect(0, 0, 1024, 1024)
  })

/** Estúdio refletido pelos materiais: ambiente azul-escuro com painéis de luz. */
function studio() {
  const room = new THREE.Scene()
  const box = new THREE.BoxGeometry()
  const panel = (color: THREE.ColorRepresentation, intensity: number, size: [number, number, number], at: [number, number, number], side: THREE.Side = THREE.FrontSide) => {
    const mesh = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side }))
    mesh.scale.set(...size)
    mesh.position.set(...at)
    room.add(mesh)
  }
  panel(0x33507f, 0.55, [40, 24, 40], [0, 6, 0], THREE.BackSide)
  panel(0xffffff, 9, [14, 0.2, 7], [-2, 16, 3])
  panel(0xffffff, 6, [0.2, 9, 5], [-17, 7, 5])
  panel(0xeaf2ff, 3.2, [9, 2.2, 0.2], [7, 10, 18])
  panel(0xffffff, 1.05, [36, 23, 0.2], [0, 5, 19.4])
  panel(0x5599ee, 8, [0.2, 10, 8], [17, 6, -6])
  return room
}

export type Region = { x: number; y: number; width: number; height: number }

export type SceneOptions = {
  canvas: HTMLCanvasElement
  /** 0 é a visão geral; 1, 2 e 3 são as barras. Valores quebrados ficam entre dois enquadramentos. */
  getProgress: () => number
  /** Área da tela, em pixels, dentro da qual a peça precisa caber inteira. */
  getRegion: (width: number, height: number) => Region
  reduced: boolean
  onReady: () => void
}

export function createScene({ canvas, getProgress, getRegion, reduced, onReady }: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" })
  renderer.setClearColor(NAVY)
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.localClippingEnabled = true
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200)
  const disposables: { dispose: () => void }[] = []
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item)
    return item
  }

  const pmrem = keep(new THREE.PMREMGenerator(renderer))
  scene.environment = keep(pmrem.fromScene(studio(), 0.02)).texture

  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(-5, 9, 8)
  key.target.position.set(0, 1.5, 0)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 5
  key.shadow.normalBias = 0.03
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -5, near: 2, far: 26 })
  const rim = new THREE.DirectionalLight(0x5599ee, 2.6)
  rim.position.set(7, 5, -6)
  const glint = new THREE.PointLight(0xffd070, 6, 4)
  scene.add(key, key.target, rim, glint)

  // Barras
  const low = new THREE.Color("#154391")
  const high = new THREE.Color("#3f8cec")
  const solid = new THREE.Group()
  const barMeshes = bars.map(({ from, ctrl, to }) => {
    const shape = new THREE.Shape()
    shape.moveTo(px(from[0]), 0)
    shape.lineTo(px(from[0]), py(from[1]))
    shape.quadraticCurveTo(px(ctrl[0]), py(ctrl[1]), px(to[0]), py(to[1]))
    shape.lineTo(px(to[0]), 0)
    const geometry = keep(new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 32 }))
    geometry.translate(0, 0, -DEPTH / 2)
    const pos = geometry.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const color = new THREE.Color()
    for (let i = 0; i < pos.count; i++) color.lerpColors(low, high, clamp(pos.getY(i) / 4.9, 0, 1)).toArray(colors, i * 3)
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    const material = keep(new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.9 }))
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = true
    mesh.receiveShadow = true
    solid.add(mesh)
    return mesh
  })

  // Seta, revelada da esquerda para a direita por um plano de corte
  const reveal = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 4)
  const arrowShape = new THREE.Shape()
  arrowShape.moveTo(px(arrow.start[0]), py(arrow.start[1]))
  arrowShape.quadraticCurveTo(px(arrow.lower.ctrl[0]), py(arrow.lower.ctrl[1]), px(arrow.lower.to[0]), py(arrow.lower.to[1]))
  for (const [x, y] of arrow.head) arrowShape.lineTo(px(x), py(y))
  arrowShape.lineTo(px(arrow.upper.to[0]), py(arrow.upper.to[1]))
  arrowShape.quadraticCurveTo(px(arrow.upper.ctrl[0]), py(arrow.upper.ctrl[1]), px(arrow.end[0]), py(arrow.end[1]))
  const arrowGeometry = keep(new THREE.ExtrudeGeometry(arrowShape, { depth: 0.62, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 60 }))
  arrowGeometry.translate(0, 0, -0.31)
  const gold = keep(new THREE.MeshPhysicalMaterial({ color: 0xf4b73d, metalness: 1, roughness: 0.3, envMapIntensity: 1, toneMapped: false, clippingPlanes: [reveal], side: THREE.DoubleSide }))
  // O matiz é sempre o dourado da marca. A luz muda apenas o brilho.
  gold.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
      float shade = mix(.5, .92, smoothstep(.15, .95, peak));
      outgoingLight = mix(vec3(1., .524, .052) * shade, vec3(1., .68, .2), clamp((peak - .95) * .12, 0., .4));
      #include <opaque_fragment>`,
    )
  }
  const arrowMesh = new THREE.Mesh(arrowGeometry, gold)
  arrowMesh.castShadow = true
  solid.add(arrowMesh)

  // Reflexo: cópia espelhada vista através de um piso quase opaco
  const mirror = solid.clone()
  mirror.scale.y = -1
  mirror.traverse((item) => {
    item.castShadow = false
    item.receiveShadow = false
  })
  const ground = (size: number, material: THREE.Material, level: number, order: number) => {
    const mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(size, size)), keep(material))
    mesh.rotation.x = -Math.PI / 2
    mesh.position.y = level
    mesh.renderOrder = order
    scene.add(mesh)
    return mesh
  }
  ground(120, new THREE.MeshBasicMaterial({ color: NAVY, transparent: true, opacity: 0.84, toneMapped: false }), -0.05, 1)
  ground(16, new THREE.MeshBasicMaterial({ map: keep(gridTexture()), transparent: true, depthWrite: false, toneMapped: false }), -0.035, 2)
  ground(40, new THREE.ShadowMaterial({ color: 0x02060f, opacity: 0.5, depthWrite: false }), -0.03, 3).receiveShadow = true
  scene.add(solid, mirror)

  // Textos na face das barras
  const labels = bars.map(({ title, detail, from }) => {
    const material = keep(new THREE.MeshBasicMaterial({ map: keep(labelTexture(title, detail)), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }))
    const mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(1.4, 1.4)), material)
    mesh.position.set(px(from[0]) + 0.16 + 0.7, 0.85, 0)
    mesh.renderOrder = 5
    scene.add(mesh)
    return mesh
  })

  // Linhas verticais na face de cada barra, por onde sobem os dados
  const lanes = bars.flatMap(({ title, from, ctrl, to }, bar) =>
    Array.from({ length: LANES }, (_, i) => {
      const t = 0.1 + (0.8 * i) / (LANES - 1)
      const curve = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c
      const bottom = 0.72 + title.length * 0.21
      return { bar, x: curve(px(from[0]), px(ctrl[0]), px(to[0])), bottom, top: Math.max(bottom + 0.1, curve(py(from[1]), py(ctrl[1]), py(to[1])) - 0.16), seed: Math.abs(Math.sin((i + 1) * 91.7 + bar * 37.3)) }
    }),
  )
  const glow = () => keep(new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))
  const instanced = (w: number, h: number, count: number) => {
    const mesh = keep(new THREE.InstancedMesh(keep(new THREE.PlaneGeometry(w, h)), glow(), count))
    mesh.frustumCulled = false
    mesh.renderOrder = 4
    scene.add(mesh)
    return mesh
  }
  const laneMesh = instanced(0.008, 1, lanes.length)
  const pulseMesh = instanced(0.02, 0.22, lanes.length * PULSES)
  // Dados que chegam pelo piso até a base das barras
  const floorMesh = instanced(0.022, 0.5, FLOOR_PULSES)
  const flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2)

  // Contorno da peça, usado para calcular a distância da câmera
  const outline = [
    ...bars.flatMap(({ from, to }, bar) =>
      [from, to].flatMap(([x, y]) => [0, py(y)].flatMap((h) => [-FRONT, FRONT].map((z) => ({ bar, point: new THREE.Vector3(px(x), h, z) })))),
    ),
    ...[arrow.start, arrow.end, ...arrow.head].flatMap(([x, y]) => [-0.4, 0.4].map((z) => ({ bar: -1, point: new THREE.Vector3(px(x), py(y), z) }))),
  ]
  const probe = new THREE.Vector3()

  const matrix = new THREE.Matrix4()
  const tint = new THREE.Color()
  const blue = new THREE.Color(0x9cd0ff)
  const amber = new THREE.Color(0xffc64a)
  const target = new THREE.Vector3(0, 2.4, 0)
  const position = new THREE.Vector3()
  const scale = new THREE.Vector3()
  const upright = new THREE.Quaternion()
  const advance = bars.map(() => 0)
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 }

  let frame = 0
  let running = false
  let last = 0
  let time = reduced ? 10 : 0
  let progress = getProgress()
  let ready = false
  let width = 0
  let height = 0
  let region: Region = { x: 0, y: 0, width: 0, height: 0 }

  /** Aproxima a câmera o máximo possível sem que a peça saia da área livre da tela. */
  function frameObject(az: number, el: number) {
    camera.clearViewOffset()
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    const box = { x0: 0, x1: 0, y0: 0, y1: 0 }
    const measure = (dist: number) => {
      camera.position.set(target.x + dist * Math.sin(az) * Math.cos(el), target.y + dist * Math.sin(el), target.z + dist * Math.cos(az) * Math.cos(el))
      camera.lookAt(target)
      camera.updateMatrixWorld()
      box.x0 = box.y0 = Infinity
      box.x1 = box.y1 = -Infinity
      for (const { bar, point } of outline) {
        probe.copy(point)
        if (bar >= 0) probe.z += advance[bar]
        probe.project(camera)
        const x = ((probe.x + 1) / 2) * width
        const y = ((1 - probe.y) / 2) * height
        box.x0 = Math.min(box.x0, x)
        box.x1 = Math.max(box.x1, x)
        box.y0 = Math.min(box.y0, y)
        box.y1 = Math.max(box.y1, y)
      }
    }
    let near = 7
    let far = 90
    for (let i = 0; i < 16; i++) {
      const middle = (near + far) / 2
      measure(middle)
      if (box.x1 - box.x0 > region.width || box.y1 - box.y0 > region.height) near = middle
      else far = middle
    }
    measure(far)
    camera.setViewOffset(width, height, (box.x0 + box.x1) / 2 - region.x - region.width / 2, (box.y0 + box.y1) / 2 - region.y - region.height / 2, width, height)
  }

  function render() {
    // Permanece um pouco em cada enquadramento e transita no meio do caminho.
    const index = Math.min(Math.floor(progress), poses.length - 2)
    const k = THREE.MathUtils.smoothstep(progress - index, 0.18, 0.82)
    const a = poses[index]
    const b = poses[index + 1]
    const focus = index + k
    const strength = bars.map((_, i) => {
      const near = clamp(1 - Math.abs(focus - (i + 1)), 0, 1)
      advance[i] = near * ADVANCE
      return lerp(0.4, 1, Math.max(near, clamp(1 - focus, 0, 1)))
    })
    frameObject(lerp(a.az, b.az, k) + pointer.sx * 0.12, Math.max(0.04, lerp(a.el, b.el, k) + pointer.sy * 0.05))

    barMeshes.forEach((mesh, i) => {
      const grow = Math.max(0.001, easeOut((time - 0.15 * i) / 1))
      for (const item of [mesh, mirror.children[i]]) {
        item.scale.y = grow
        item.position.z = advance[i]
      }
      mesh.material.color.setScalar(strength[i])
      labels[i].position.z = FRONT + 0.012 + advance[i]
      labels[i].material.opacity = clamp((time - 1 - 0.1 * i) / 0.4, 0, 1) * lerp(0.2, 1, (strength[i] - 0.4) / 0.6)
    })
    reveal.constant = lerp(-3.2, 3.2, easeOut((time - 0.7) / 1.3))

    const shown = clamp((time - 1.1) / 0.6, 0, 1)
    lanes.forEach((lane, i) => {
      const z = FRONT + 0.006 + advance[lane.bar]
      const length = lane.top - lane.bottom
      matrix.compose(position.set(lane.x, lane.bottom + length / 2, z), upright, scale.set(1, length, 1))
      laneMesh.setMatrixAt(i, matrix)
      laneMesh.setColorAt(i, tint.copy(blue).multiplyScalar(0.2 * shown * strength[lane.bar]))
      for (let n = 0; n < PULSES; n++) {
        const t = (lane.seed + n / PULSES + time * (0.06 + lane.seed * 0.07)) % 1
        matrix.compose(position.set(lane.x, lerp(lane.bottom + 0.08, lane.top - 0.08, t), z), upright, scale.set(1, 0.6 + lane.seed * 0.6, 1))
        pulseMesh.setMatrixAt(i * PULSES + n, matrix)
        tint.copy((i + n) % 8 === 0 ? amber : blue).multiplyScalar(Math.sin(t * Math.PI) ** 2 * 0.75 * shown * strength[lane.bar])
        pulseMesh.setColorAt(i * PULSES + n, tint)
      }
    })
    for (let i = 0; i < FLOOR_PULSES; i++) {
      const seed = Math.abs(Math.sin((i + 1) * 53.3))
      const t = (seed + time * (0.05 + seed * 0.05)) % 1
      // As linhas do piso ficam a cada 2/3 de unidade.
      matrix.compose(position.set((((i * 5) % 9) - 4) * (2 / 3), -0.028, lerp(6.4, 0.9, t)), flat, scale.set(1, 1, 1))
      floorMesh.setMatrixAt(i, matrix)
      floorMesh.setColorAt(i, tint.copy(i % 5 === 0 ? amber : blue).multiplyScalar(Math.sin(t * Math.PI) ** 2 * 0.5 * shown))
    }
    for (const mesh of [laneMesh, pulseMesh, floorMesh]) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }

    // Brilho que percorre a seta
    const g = (time * 0.16) % 1
    glint.position.set(lerp(-2.9, 2.9, g), lerp(2.3, 6, g ** 2) + 0.2, 1.3)

    renderer.render(scene, camera)
    if (!ready && time > 0.05) {
      ready = true
      onReady()
    }
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const dt = Math.min((now - last) / 1000, 0.1)
    last = now
    const goal = getProgress()
    if (reduced) {
      if (goal === progress && ready) return
      progress = goal
    } else {
      time += dt
      const follow = 1 - Math.exp(-dt * 7)
      progress += (goal - progress) * follow
      pointer.sx += (pointer.x - pointer.sx) * follow * 0.5
      pointer.sy += (pointer.y - pointer.sy) * follow * 0.5
    }
    if (width && height) render()
  }

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    pointer.x = e.clientX / window.innerWidth - 0.5
    pointer.y = e.clientY / window.innerHeight - 0.5
  }
  if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true })

  return {
    resize(w: number, h: number) {
      width = w
      height = h
      if (!w || !h) return
      region = getRegion(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.setSize(w, h, false)
      render()
    },
    setRunning(on: boolean) {
      if (on === running) return
      running = on
      cancelAnimationFrame(frame)
      if (on) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onPointer)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
