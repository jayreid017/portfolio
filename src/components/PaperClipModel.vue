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
 camera.position.set(0, 0, 4)
 camera.lookAt(0, 0, 0)

 renderer = new WebGLRenderer({ alpha: true, antialias: true })
 renderer.outputColorSpace = SRGBColorSpace
 renderer.toneMapping = ACESFilmicToneMapping
 renderer.toneMappingExposure = 1.08
 renderer.shadowMap.enabled = true
 renderer.shadowMap.type = PCFSoftShadowMap
 renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
 host.appendChild(renderer.domElement)

 const raycaster = new Raycaster()
 const pointer = new Vector2()
 const hitTargets: Mesh[] = []
 let isFlipped = false
 let modelLoaded = false

 const setPointerFromEvent = (event: PointerEvent) => {
 if (!renderer) return
 const bounds = renderer.domElement.getBoundingClientRect()
 pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
 pointer.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
 raycaster.setFromCamera(pointer, camera)
 }

 const isPointerOnPaperClip = (event: PointerEvent) => {
 if (!modelLoaded) return false
 setPointerFromEvent(event)
 return raycaster.intersectObjects(hitTargets, false).length > 0
 }

 const updateHoverCursor = (event: PointerEvent) => {
 host.style.cursor = isPointerOnPaperClip(event) ? 'pointer' : 'default'
 }

 const handleClick = (event: PointerEvent) => {
 if (!isPointerOnPaperClip(event)) return
 isFlipped = !isFlipped
 host.style.cursor = 'pointer'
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

 const ambientLight = new AmbientLight(new Color('#008000'), )
 scene.add(ambientLight)

 const keyLight = new DirectionalLight(new Color('#008000'), 4.4)
 keyLight.position.set(-1.1, 1.7, 2.5)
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

 const fillLight = new DirectionalLight(new Color('#c8ddff'), 0.9)
 fillLight.position.set(1.2, -1, 1.4)
 scene.add(fillLight)

 const shadowCatcher = new Mesh(
 new PlaneGeometry(5, 5),
 new ShadowMaterial({ color: '#6d511d', opacity: 0.18 }),
 )
 shadowCatcher.position.y = -0.12
 shadowCatcher.position.z = 0
 shadowCatcher.receiveShadow = true
 scene.add(shadowCatcher)

 const paperClip = new Group()
 
 paperClip.position.set(0, 0, 0)
 scene.add(paperClip)

 const loader = new GLTFLoader()

 loader.load(
 '/models/paper_clip/scene.gltf',
 (gltf) => {
 const model = gltf.scene

 model.traverse((child) => {
 if (child instanceof Mesh) {
 child.castShadow = true
 child.receiveShadow = true
 hitTargets.push(child)
 }
 })

 const bounds = new Box3().setFromObject(model)
 const size = new Vector3()
 const center = new Vector3()

 bounds.getSize(size)
 bounds.getCenter(center)

 model.position.sub(center)
 paperClip.add(model)
 
model.rotation.x = Math.PI / 2

 const maxDim = Math.max(size.x, size.y, size.z) || 1
 const scale = .2 / maxDim
 paperClip.scale.setScalar(scale)

 // face the camera
 paperClip.rotation.set(0, 0, 0)

 const framedSize = maxDim * scale
 camera.position.set(0, 0, Math.max(framedSize * 3.2, 3))
 camera.lookAt(0, 0, 0)
 camera.near = 0.01
 camera.far = 100
 camera.updateProjectionMatrix()

 modelLoaded = true
 },
 undefined,
 (error) => {
 console.error('Failed to load /models/paper_clip/scene.gltf', error)
 },
 )

 const resize = () => {
 const { width, height } = host.getBoundingClientRect()
 renderer?.setSize(width, height, false)
 camera.aspect = width / Math.max(height, 1)
 camera.updateProjectionMatrix()
 }

 resizeObserver = new ResizeObserver(resize)
 resizeObserver.observe(host)
 resize()

 let currentFlip = 0

 const render = () => {
 animationFrame = window.requestAnimationFrame(render)

 const targetFlip = isFlipped ? Math.PI : 0
 currentFlip += (targetFlip - currentFlip) * 0.12

 // front-facing paperclip, flipping around Y like turning it over
 paperClip.rotation.x = 0
 paperClip.rotation.y = currentFlip
 paperClip.rotation.z = 1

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