<script setup lang="ts">
interface Props {
  color?: string
  size?: string
  opacity?: number
}

const props = withDefaults(defineProps<Props>(), {
  color: '#ead8ae',
  size: '4rem',
  opacity: 35
})
</script>

<template>
  <div
    class="absolute inset-0 pointer-events-none z-0"
    :style="{
      backgroundImage: `linear-gradient(to right, ${props.color} 1px, transparent 1px), linear-gradient(to bottom, ${props.color} 1px, transparent 1px)`,
      backgroundSize: `${props.size} ${props.size}`,
      opacity: `${props.opacity}%`
    }"
  />
</template>
