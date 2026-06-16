<script setup lang="ts">
import bgTexture from '@/assets/img/bg-color-texture.png'

const projects = [
  {
    title: 'Aetherius',
    category: 'Luxury E-Commerce Portal',
    description:
      'An immersive bespoke shopping platform featuring high-fidelity WebGL product models, elegant sliding page transitions, and a clean minimalist checkout flow.',
    tags: ['Vue.js', 'Three.js', 'Vite', 'GSAP'],
    link: '#',
  },
  {
    title: 'Chronos',
    category: 'Editorial Design System',
    description:
      'A modular UI/UX system crafted for digital editorial publishers, prioritizing precise grid alignments, luxury serif typography scales, and fluid responsive behaviors.',
    tags: ['TypeScript', 'Tailwind CSS', 'Figma', 'SCSS'],
    link: '#',
  },
  {
    title: 'Solaria',
    category: 'Sustainable Architecture Portfolio',
    description:
      'An interactive portfolio showcasing eco-luxury architectural designs with interactive gallery transitions, custom SVG illustrations, and high-performance load times.',
    tags: ['Vue 3', 'GLSL', 'Vite', 'Node.js'],
    link: '#',
  },
]
</script>

<template>
  <section
    id="projects"
    class="relative w-screen h-screen overflow-hidden text-[#f5f0e8] flex flex-col justify-center px-6 py-16 lg:py-0 border-t border-gold/20"
    :style="{
      backgroundImage: `url(${bgTexture})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }"
  >
    <!-- Decorative overlay grid -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(155,133,87,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(155,133,87,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-20 z-0"></div>

    <!-- Soft dark vignette -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none z-0"></div>

    <div class="relative z-10 max-w-6xl w-full mx-auto flex flex-col justify-center">

      <!-- Section Heading -->
      <div class="projects-heading flex flex-col items-center mb-8 lg:mb-12">
        <span class="font-lato font-light text-xs sm:text-sm tracking-[0.35em] text-gold uppercase mb-2">Portfolio</span>

        <h2
          class="font-cormorant font-bold text-[#ead8ae] uppercase tracking-[0.15em] leading-none flex gap-4"
          style="font-size: clamp(2.5rem, 5vw, 4rem);"
        >
          <span class="heading-left">Selected</span>
          <span class="heading-right">Works</span>
        </h2>

        <div class="heading-ornament flex items-center w-48 gap-3 mt-4">
          <span class="flex-1 h-px bg-gold/40"></span>
          <span class="text-gold text-xs leading-none">✦</span>
          <span class="flex-1 h-px bg-gold/40"></span>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
        <div
          v-for="proj in projects"
          :key="proj.title"
          class="project-card group relative rounded-2xl border border-gold/20 bg-forest/40 backdrop-blur-md p-8 flex flex-col justify-between h-[450px] lg:h-[500px] transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-[0_15px_40px_rgba(155,133,87,0.15)] cursor-pointer"
        >
          <!-- Corner decorations -->
          <span class="absolute top-3 left-3 text-gold/20 text-[0.6rem] select-none">✦</span>
          <span class="absolute top-3 right-3 text-gold/20 text-[0.6rem] select-none">✦</span>
          <span class="absolute bottom-3 left-3 text-gold/20 text-[0.6rem] select-none">✦</span>
          <span class="absolute bottom-3 right-3 text-gold/20 text-[0.6rem] select-none">✦</span>

          <div>
            <!-- Monogram -->
            <div class="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-[#092416] mb-6 transition-all duration-500 group-hover:border-gold/70 group-hover:scale-105">
              <span class="font-cormorant font-bold text-gold text-lg select-none">
                {{ proj.title[0] }}
              </span>
            </div>

            <!-- Category -->
            <span class="font-lato font-light text-[0.7rem] sm:text-xs tracking-[0.2em] text-gold uppercase block mb-1">
              {{ proj.category }}
            </span>

            <!-- Title -->
            <h3 class="font-cormorant font-bold text-[#ead8ae] text-2xl lg:text-3xl leading-snug tracking-wide group-hover:text-gold transition-colors duration-300">
              {{ proj.title }}
            </h3>

            <!-- Description -->
            <p class="font-lato font-light text-[#f5f0e8]/75 text-xs sm:text-sm leading-relaxed mt-4">
              {{ proj.description }}
            </p>
          </div>

          <div>
            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 mb-6">
              <span
                v-for="tag in proj.tags"
                :key="tag"
                class="font-lato font-light text-[0.65rem] text-[#ead8ae] border border-gold/20 rounded-full px-2.5 py-0.5 tracking-wider bg-[#092416]/50"
              >
                {{ tag }}
              </span>
            </div>

            <!-- CTA -->
            <a
              :href="proj.link"
              class="font-lato font-bold text-[0.7rem] sm:text-xs tracking-[0.2em] text-[#ead8ae] uppercase flex items-center gap-1.5 mt-auto group-hover:text-gold transition-colors duration-300"
            >
              Explore Project <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>