<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useThreeScene, type ThreeSceneSystem } from '../../three/useThreeScene'
import { addPencil } from '../../three/models/pencil'
import { addPaperClip } from '../../three/models/paperclip'

const host = ref<HTMLDivElement | null>(null)

let system: ThreeSceneSystem | undefined
let resizeObserver: ResizeObserver | undefined
let pencilDispose: (() => void) | undefined

onMounted(() => {
  if (!host.value) return

  system = useThreeScene(host.value)

  // ✏️ Pencil — returns { pencil, dispose } so scroll listener is tracked
  const pencilResult = addPencil(system)
  pencilDispose = pencilResult.dispose

  const isMobile = window.innerWidth < 768

  // 📎 Paperclip #1
  addPaperClip(system, {
    position: isMobile ? [-0.4, 0.7, 0.04] : [-0.7, 0.75, 0.04],
    scale: isMobile ? 8 : 11,
  })

  // 📎 Paperclip #2
  addPaperClip(system, {
    position: isMobile ? [0.48, -0.45, 0.05] : [0.72, -0.75, 0.05],
    scale: isMobile ? 8 : 11,
    rotation: [0, 0.3, 5],
  })

  resizeObserver = new ResizeObserver(() => system?.resize())
  resizeObserver.observe(host.value)

  system.resize()
  system.start()
})

onBeforeUnmount(() => {
  pencilDispose?.()
  resizeObserver?.disconnect()
  system?.dispose()
})
</script>

<template>
  <div ref="host" class="absolute inset-0 overflow-visible"></div>
</template>

