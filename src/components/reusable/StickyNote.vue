<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  color: {
    type: String,
    default: 'yellow',
    // Validate that the color is one of our supported options
    validator: (value: string) => ['yellow', 'pink', 'blue', 'green', 'purple'].includes(value)
  },
  rotation: {
    type: String,
    default: 'rotate-2', // Allows passing different Tailwind rotation classes like '-rotate-3', 'rotate-6'
  }
})

// Map colors to their specific Tailwind classes
const colorClasses = computed(() => {
  const colors: Record<string, string> = {
    yellow: 'bg-yellow-200 text-yellow-900 shadow-yellow-500/20',
    pink: 'bg-pink-200 text-pink-900 shadow-pink-500/20',
    blue: 'bg-blue-200 text-blue-900 shadow-blue-500/20',
    green: 'bg-green-200 text-green-900 shadow-green-500/20',
    purple: 'bg-purple-200 text-purple-900 shadow-purple-500/20'
  }
  return colors[props.color] || colors.yellow
})
</script>

<template>
  <div 
    :class="[
      'relative p-6 w-64 min-h-[13rem] shadow-xl transition-transform duration-300 hover:scale-105 hover:z-50 rounded-br-3xl flex flex-col',
      colorClasses,
      rotation
    ]"
  >
    <!-- Folded corner effect -->
    <div class="absolute bottom-0 right-0 w-8 h-8 bg-black/10 rounded-tl-2xl rounded-br-3xl"></div>
    
    <!-- Push Pin at the top center -->
    <div class="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-500 shadow-[0_2px_4px_rgba(0,0,0,0.4)] border border-red-700 z-10">
      <div class="absolute top-0.5 left-1 w-1 h-1 bg-white rounded-full opacity-60"></div>
    </div>
    
    <!-- Note Content -->
    <div class="mt-6 flex-grow font-handwriting text-lg leading-relaxed whitespace-pre-line">
      <slot>Put your note text here!</slot>
    </div>
  </div>
</template>

<style scoped>
/* Fallback to handwriting-style fonts for the note text */
.font-handwriting {
  font-family: 'Comic Sans MS', 'Chalkboard SE', 'Marker Felt', sans-serif;
}
</style>
