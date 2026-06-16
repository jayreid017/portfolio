import { Group, Mesh, MeshStandardMaterial, Color } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { ThreeSceneSystem } from '../useThreeScene'
import { alignModelToShadowPlane } from '../alignModelToShadowPlane'

const lerp = (current: number, target: number, speed: number) =>
    current + (target - current) * speed

type PaperClipOptions = {
    position?: [number, number, number]
    rotation?: [number, number, number]
    scale?: number
}

export function addPaperClip(
    system: ThreeSceneSystem,
    options: PaperClipOptions = {},
) {
    const paperClip = new Group()

    paperClip.position.set(
        options.position?.[0] ?? -0.75,
        options.position?.[1] ?? 0.78,
        options.position?.[2] ?? 0.0005,
    )

    paperClip.scale.setScalar(options.scale ?? 16)

    paperClip.rotation.set(
        options.rotation?.[0] ?? 0,
        options.rotation?.[1] ?? 0,
        options.rotation?.[2] ?? 0.72,
    )

    system.scene.add(paperClip)

    let isFlipped = false
    let currentFlip = 0
    const baseZ = paperClip.rotation.z

    new GLTFLoader().load('/models/paper_clip/scene.gltf', (gltf) => {
        const model = gltf.scene

        const goldMaterial = new MeshStandardMaterial({
            color: new Color(0xA98247),
            metalness: 1.0,
            roughness: 0.35,
            envMapIntensity: 2.0,
        })

        model.traverse((child) => {
            if (child instanceof Mesh) {
                // Smooth shading
                child.geometry.computeVertexNormals()

                child.castShadow = true
                child.receiveShadow = true

                child.material = goldMaterial
            }
        })

        model.rotation.x = Math.PI / 2

        alignModelToShadowPlane(model, {
            lift: 0.001,
        })

        paperClip.add(model)

        system.registerInteractable(paperClip, () => {
            isFlipped = !isFlipped
        })
    })

    system.addUpdate(() => {
        const targetFlip = isFlipped ? Math.PI : 0
        currentFlip = lerp(currentFlip, targetFlip, 0.12)

        paperClip.rotation.x = 0
        paperClip.rotation.y = currentFlip
        paperClip.rotation.z = baseZ
    })

    return paperClip
}