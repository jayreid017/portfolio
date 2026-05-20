<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useThreeScene, type ThreeSceneSystem } from '../three/useThreeScene'
import { addPencil } from '../three/models/pencil'
import { addPaperClip } from '../three/models/paperclip'
onMounted(() => {
  if (!host.value) return

  system = useThreeScene(host.value)

  // ✏️ Pencil
  addPencil(system)

  // 📎 Paperclip #1
  addPaperClip(system, {
    position: [-0.75, 0.78, 0.04],
    scale: 12,
  })

  // 📎 Paperclip #2 (different position)
  addPaperClip(system, {
    position: [0.8, -0.3, 0.05],
    scale: 12,
    rotation: [0, 0.3, 5],
  })

  resizeObserver = new ResizeObserver(() => system?.resize())
  resizeObserver.observe(host.value)

  system.resize()
  system.start()
})
const host = ref<HTMLDivElement | null>(null)

let system: ThreeSceneSystem | undefined
let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  if (!host.value) return

  system = useThreeScene(host.value)
  addPencil(system)
  addPaperClip(system)

  resizeObserver = new ResizeObserver(() => system?.resize())
  resizeObserver.observe(host.value)
  system.resize()
  system.start()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  system?.dispose()
})
</script>

<template>
  <div ref="host" class="absolute inset-0 overflow-visible"></div>
</template>
