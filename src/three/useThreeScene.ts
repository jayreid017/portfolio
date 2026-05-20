import {
  ACESFilmicToneMapping,
  AmbientLight,
  Clock,
  Color,
  DirectionalLight,
  Mesh,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
  type Object3D,
} from 'three'

export type AnimationUpdate = (delta: number, elapsed: number) => void

export interface Interactable {
  object: Object3D
  onClick: () => void
}

export interface ThreeSceneSystem {
  scene: Scene
  camera: PerspectiveCamera
  renderer: WebGLRenderer
  raycaster: Raycaster
  pointer: Vector2
  interactables: Interactable[]
  addUpdate: (update: AnimationUpdate) => () => void
  registerInteractable: (object: Object3D, onClick: () => void) => void
  start: () => void
  stop: () => void
  resize: () => void
  dispose: () => void
}

export function useThreeScene(host: HTMLElement): ThreeSceneSystem {
  const scene = new Scene()
  scene.background = null

  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, 4.1)
  camera.lookAt(0, 0, 0)

  const renderer = new WebGLRenderer({ alpha: true, antialias: true })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.className = 'block h-full w-full'
  host.appendChild(renderer.domElement)

  const raycaster = new Raycaster()
  const pointer = new Vector2()
  const clock = new Clock()
  const interactables: Interactable[] = []
  const updates = new Set<AnimationUpdate>()
  let animationFrame = 0
  let hovered: Interactable | undefined

  const ambientLight = new AmbientLight(new Color('#fff7df'), 1.65)
  scene.add(ambientLight)

  const keyLight = new DirectionalLight(new Color('#fff2cf'), 4.4)
  keyLight.position.set(-1.35, 1.85, 1.5)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(2048, 2048)
  keyLight.shadow.camera.near = 0.1
  keyLight.shadow.camera.far = 8
  keyLight.shadow.camera.left = -2.4
  keyLight.shadow.camera.right = 2.4
  keyLight.shadow.camera.top = 2.4
  keyLight.shadow.camera.bottom = -2.4
  keyLight.shadow.bias = -0.00008
  scene.add(keyLight)

  const fillLight = new DirectionalLight(new Color('#c8ddff'), 0.85)
  fillLight.position.set(1.5, -1, 1.4)
  scene.add(fillLight)

  const shadowCatcher = new Mesh(
    new PlaneGeometry(6, 6),
    new ShadowMaterial({ color: '#6d511d', opacity: 0.22 }),
  )
  shadowCatcher.position.z = 0.055
  shadowCatcher.receiveShadow = true
  scene.add(shadowCatcher)

  const normalizePointer = (event: PointerEvent) => {
    const bounds = renderer.domElement.getBoundingClientRect()
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    pointer.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
    raycaster.setFromCamera(pointer, camera)
  }

  const findInteractable = () => {
    const objects = interactables.map((interactable) => interactable.object)
    const hits = raycaster.intersectObjects(objects, true)
    const hit = hits.find((entry) => entry.object.visible)
    if (!hit) return undefined

    return interactables.find((interactable) => {
      let object: Object3D | null = hit.object
      while (object) {
        if (object === interactable.object) return true
        object = object.parent
      }
      return false
    })
  }

  const updateHover = (event: PointerEvent) => {
    normalizePointer(event)
    hovered = findInteractable()
    renderer.domElement.style.cursor = hovered ? 'pointer' : 'default'
  }

  const handleClick = (event: PointerEvent) => {
    normalizePointer(event)
    const target = findInteractable()
    target?.onClick()
  }

  const clearHover = () => {
    hovered = undefined
    renderer.domElement.style.cursor = 'default'
  }

  renderer.domElement.addEventListener('pointermove', updateHover)
  renderer.domElement.addEventListener('click', handleClick)
  renderer.domElement.addEventListener('pointerleave', clearHover)

  const resize = () => {
    const { width, height } = host.getBoundingClientRect()
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(height, 1)
    camera.updateProjectionMatrix()
  }

  const render = () => {
    animationFrame = window.requestAnimationFrame(render)
    const delta = clock.getDelta()
    const elapsed = clock.elapsedTime
    updates.forEach((update) => update(delta, elapsed))
    renderer.render(scene, camera)
  }

  const addUpdate = (update: AnimationUpdate) => {
    updates.add(update)
    return () => updates.delete(update)
  }

  const registerInteractable = (object: Object3D, onClick: () => void) => {
    interactables.push({ object, onClick })
  }

  return {
    scene,
    camera,
    renderer,
    raycaster,
    pointer,
    interactables,
    addUpdate,
    registerInteractable,
    start: () => {
      clock.start()
      render()
    },
    stop: () => {
      window.cancelAnimationFrame(animationFrame)
      clock.stop()
    },
    resize,
    dispose: () => {
      window.cancelAnimationFrame(animationFrame)
      renderer.domElement.removeEventListener('pointermove', updateHover)
      renderer.domElement.removeEventListener('click', handleClick)
      renderer.domElement.removeEventListener('pointerleave', clearHover)
      renderer.dispose()
      renderer.domElement.remove()
      interactables.length = 0
      updates.clear()
    },
  }
}
