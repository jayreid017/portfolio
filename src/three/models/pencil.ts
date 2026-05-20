import { Box3, Group, Mesh, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { ThreeSceneSystem } from '../useThreeScene'

const lerp = (current: number, target: number, speed: number) => {
  return current + (target - current) * speed
}

export function addPencil(system: ThreeSceneSystem) {
  const pencil = new Group()
  const basePosition = new Vector3(1.5, 0.12, 0.08)
  pencil.position.copy(basePosition)
  pencil.scale.setScalar(9)
  pencil.rotation.x = -Math.PI / 2
  pencil.rotation.y = 0.12
  system.scene.add(pencil)

  let isShifted = false
  let currentX = 0
  let currentRoll = 0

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

  system.addUpdate(() => {
    const targetX = isShifted ? 0.16 : 0
    const targetRoll = isShifted ? Math.PI * 0.5 : 0

    currentX = lerp(currentX, targetX, 0.12)
    currentRoll = lerp(currentRoll, targetRoll, 0.12)

    pencil.position.set(basePosition.x + currentX, basePosition.y, basePosition.z)
    pencil.rotation.x = -Math.PI / 2
    pencil.rotation.y = 0.12
    pencil.rotation.z = currentRoll
  })

  return pencil
}
