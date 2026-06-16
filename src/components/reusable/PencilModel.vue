<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import {
 ACESFilmicToneMapping,
 AmbientLight,
 Box3,
 Color,
 DirectionalLight,
 Group,
 Mesh,
 PCFSoftShadowMap,
 PerspectiveCamera,
 PlaneGeometry,
 Raycaster,
 Scene,
 ShadowMaterial,
 SRGBColorSpace,
 Vector2,
 Vector3,
 WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const canvasHost = ref<HTMLDivElement | null>(null)

let renderer: WebGLRenderer | undefined
let animationFrame = 0
let resizeObserver: ResizeObserver | undefined
let removePointerListeners: (() => void) | undefined

onMounted(() => {
 const host = canvasHost.value
 if (!host) return

 const scene = new Scene()
 scene.background = null

 const camera = new PerspectiveCamera(32, 1, 0.1, 100)
 camera.position.set(0, 0, 3.9)
 camera.lookAt(0, 0, 0)

 renderer = new WebGLRenderer({ alpha: true, antialias: true })
 renderer.outputColorSpace = SRGBColorSpace
 renderer.toneMapping = ACESFilmicToneMapping
 renderer.toneMappingExposure = 1.05
 renderer.shadowMap.enabled = true
 renderer.shadowMap.type = PCFSoftShadowMap
 renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
 host.appendChild(renderer.domElement)

 const raycaster = new Raycaster()
 const pointer = new Vector2()
 const hitTargets: Mesh[] = []

 let isShifted = false

 const setPointerFromEvent = (event: PointerEvent) => {
 const bounds = renderer!.domElement.getBoundingClientRect()
 pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
 pointer.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
 raycaster.setFromCamera(pointer, camera)
 }

 const updateHoverCursor = (event: PointerEvent) => {
 setPointerFromEvent(event)
 const hit = raycaster.intersectObjects(hitTargets, false).length > 0
 host.style.cursor = hit ? 'pointer' : 'default'
 }

 const handleClick = (event: PointerEvent) => {
 setPointerFromEvent(event)
 const hit = raycaster.intersectObjects(hitTargets, false).length > 0
 isShifted = hit ? !isShifted : false
 host.style.cursor = hit ? 'pointer' : 'default'
 }

 const clearCursor = () => {
 host.style.cursor = 'default'
 }

 renderer.domElement.addEventListener('pointermove', updateHoverCursor)
 renderer.domElement.addEventListener('click', handleClick)
 renderer.domElement.addEventListener('pointerleave', clearCursor)

 removePointerListeners = () => {
 renderer?.domElement.removeEventListener('pointermove', updateHoverCursor)
 renderer?.domElement.removeEventListener('click', handleClick)
 renderer?.domElement.removeEventListener('pointerleave', clearCursor)
 }

 const ambientLight = new AmbientLight(new Color('#fff7df'), 1.75)
 scene.add(ambientLight)

 const keyLight = new DirectionalLight(new Color('#fff2cf'), 4.2)
 keyLight.position.set(-1.3, 1.8, 2.4)
 keyLight.castShadow = true
 keyLight.shadow.mapSize.set(2048, 2048)
 keyLight.shadow.camera.near = 0.1
 keyLight.shadow.camera.far = 8
keyLight.shadow.camera.left = -1.8
keyLight.shadow.camera.right = 1.8
keyLight.shadow.camera.top = 1.8
keyLight.shadow.camera.bottom = -1.8
 keyLight.shadow.bias = -0.00008
 scene.add(keyLight)

 const fillLight = new DirectionalLight(new Color('#c8ddff'), 0.85)
 fillLight.position.set(1.5, -0.8, 1.2)
 scene.add(fillLight)

 const shadowCatcher = new Mesh(
 new PlaneGeometry(5, 5),
 new ShadowMaterial({ color: '#6d511d', opacity: 0.2 }),
 )
 shadowCatcher.position.z = 0.03
 shadowCatcher.receiveShadow = true
 scene.add(shadowCatcher)

 const pencil = new Group()
 scene.add(pencil)

 const basePosition = new Vector3(0, 0.5, 0.06)
 pencil.position.copy(basePosition)

 new GLTFLoader().load('/models/used_pencil_-_2048px2/scene.gltf', (gltf) => {
 const model = gltf.scene

 model.traverse((child) => {
 if (child instanceof Mesh) {
 child.castShadow = true
 child.receiveShadow = true
 hitTargets.push(child)
 }
 })

 const bounds = new Box3().setFromObject(model)
 const center = new Vector3()
 bounds.getCenter(center)
 model.position.sub(center)

 pencil.add(model)
 pencil.scale.setScalar(6)
 pencil.rotation.x = -Math.PI / 2
 pencil.rotation.y = 0.12
 })

 const resize = () => {
 const { width, height } = host.getBoundingClientRect()
 renderer?.setSize(width, height, false)
 camera.aspect = width / Math.max(height, 1)
 camera.updateProjectionMatrix()
 }

 resizeObserver = new ResizeObserver(resize)
 resizeObserver.observe(host)
 resize()

let currentX = 0
let currentRoll = 0

const clickX = 0.15
const clickRoll = Math.PI * 0.5 // adjust for more/less rolling

const render = () => {
 animationFrame = window.requestAnimationFrame(render)

 const targetX = isShifted ? clickX : 0
 const targetRoll = isShifted ? clickRoll : 0

 currentX += (targetX - currentX) * 0.12
 currentRoll += (targetRoll - currentRoll) * 0.12

 pencil.position.x = basePosition.x + currentX
 pencil.position.y = basePosition.y
 pencil.position.z = basePosition.z

 pencil.rotation.x = -Math.PI / 2
 pencil.rotation.y = 0.12
 pencil.rotation.z = currentRoll

 renderer?.render(scene, camera)
}

 render()
})

onBeforeUnmount(() => {
 removePointerListeners?.()
 window.cancelAnimationFrame(animationFrame)
 resizeObserver?.disconnect()
 renderer?.dispose()
 renderer?.domElement.remove()
})
</script>

<template>
 <div ref="canvasHost" class="absolute inset-0 overflow-visible"></div>
</template>