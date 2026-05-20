<script setup lang="ts">
import SceneCanvas from './SceneCanvas.vue'
import idcard from './idcard.vue'
import cmdui from './cmdui.vue'
</script>

<template>
 <section class="relative min-h-screen w-full overflow-hidden">
 <div class="absolute inset-0 z-0">
 <SceneCanvas />
 </div>

 <div class="absolute inset-0 z-10 pointer-events-none flex items-start justify-center mt-24">
 <div class="relative pointer-events-none">
 <div class="flex flex-col">
 <span class="font-subtext text-4xl font-normal">Hello I'm</span>

 <div class="mt-4">
 <span class="font-header text-8xl font-bold text-green-800">
 Jay Mark
 </span>
 </div>

 <div class="flex gap-4 items-center justify-end mt-4">
 <span class="font-subtext text-xl font-normal text-black">
 known as
 </span>
 <span class="font-subtext text-2xl font-bold text-green-800">
 { MACKY }
 </span>
 </div>
 </div>
 </div>
 </div>

 <div class="absolute inset-0 z-10 pointer-events-none flex items-start justify-start pl-4 sm:pl-12 md:pl-24">
 <div class="pointer-events-auto -mt-4">
 <idcard />
 </div>
 </div>
 <div class="absolute inset-0  pointer-events-none flex items-end justify-start mb-10 ml-80 pr-4 sm:pr-12 md:pr-24">
 <div class="pointer-events-auto -mt-4">
 <cmdui />
 </div>
 </div>
 </section>
</template>
