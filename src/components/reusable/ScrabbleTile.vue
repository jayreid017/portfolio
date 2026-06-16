<script setup lang="ts">
defineProps({
  letter: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  rotation: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <div 
    :class="[
      'relative flex items-center justify-center w-20 h-24 md:w-28 md:h-32 rounded-lg bg-gradient-to-br from-white to-gray-200 shadow-[3px_5px_10px_rgba(0,0,0,0.6),inset_1px_2px_2px_rgba(255,255,255,1),inset_-1px_-2px_4px_rgba(0,0,0,0.1)] border border-gray-300 text-black font-sans hover:-translate-y-2 hover:shadow-[5px_8px_15px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-default select-none group',
      rotation
    ]"
  >
    <span class="text-5xl md:text-7xl font-bold uppercase z-10">{{ letter }}</span>
    <span class="absolute bottom-1.5 md:bottom-2.5 right-2 md:right-3 text-sm md:text-base font-bold z-10">{{ score }}</span>
  </div>
</template>

<style scoped>
</style>
