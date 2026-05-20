<script setup lang="ts">
import HeroSection from './components/HeroSection.vue'
</script>

<template>
  <!-- Global Light Wood Wall Background -->
  <div class="min-h-screen relative bg-[#fff6df]">
    <!-- Subtle panel/grid effect simulating wood panels or a soft wall grid -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#ead8ae_1px,transparent_1px),linear-gradient(to_bottom,#ead8ae_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35"></div>

    <main class="relative z-10 min-h-screen">
      <HeroSection />
    </main>
  </div>
</template>

<style scoped>
</style>
