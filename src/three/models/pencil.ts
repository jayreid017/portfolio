import { Box3, Group, Mesh, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { ThreeSceneSystem } from '../useThreeScene'

const lerp = (current: number, target: number, speed: number) => {
  return current + (target - current) * speed
}

// Total rotation when fully scrolled to the About section (2 full rolls = 4π)
const FULL_ROLL = Math.PI * 4

export function addPencil(system: ThreeSceneSystem) {
  const pencil = new Group()

  const isMobile = window.innerWidth < 768
  const basePosition = new Vector3(isMobile ? 0.62 : 1.62, isMobile ? -0.16 : 0.12, 0.08)
  pencil.position.copy(basePosition)
  pencil.scale.setScalar(isMobile ? 6.2 : 8.2)

  pencil.rotation.x = -Math.PI / 2
  pencil.rotation.y = 0.12
  system.scene.add(pencil)

  let isShifted = false
  let currentX = 0
  let currentRoll = 0

  // Scroll state
  let scrollTarget = 0
  let currentScrollRoll = 0

  const onScroll = () => {
    // progress: 0 at top of page → 1 when scrolled exactly one viewport height (About section)
    const progress = Math.min(window.scrollY / window.innerHeight, 1)
    scrollTarget = progress * FULL_ROLL
  }
  window.addEventListener('scroll', onScroll, { passive: true })

  new GLTFLoader().load('/models/used_pencil_-_2048px2/scene.gltf', (gltf) => {
    const model = gltf.scene
    const bounds = new Box3().setFromObject(model)
    const center = new Vector3()
    bounds.getCenter(center)
    model.position.sub(center)

    model.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })

    pencil.add(model)
    system.registerInteractable(pencil, () => {
      isShifted = !isShifted
    })
  })

  const removeUpdate = system.addUpdate(() => {
    // Click roll
    const targetX = isShifted ? (isMobile ? 0.1 : 0.16) : 0
    const targetRoll = isShifted ? Math.PI * 0.5 : 0
    currentX = lerp(currentX, targetX, 0.12)
    currentRoll = lerp(currentRoll, targetRoll, 0.12)

    // Scroll roll — smooth follow, slightly faster lerp for responsiveness
    currentScrollRoll = lerp(currentScrollRoll, scrollTarget, 0.1)

    pencil.position.set(basePosition.x + currentX, basePosition.y, basePosition.z)
    pencil.rotation.x = -Math.PI / 2
    pencil.rotation.y = 0.12
    pencil.rotation.z = currentRoll + currentScrollRoll
  })

  const dispose = () => {
    window.removeEventListener('scroll', onScroll)
    removeUpdate()
  }

  return { pencil, dispose }
}


