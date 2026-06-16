<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import bgTexture from '@/assets/img/bg-color-texture.png'
import bgBaige from '@/assets/img/bg-color-texture-baige.png'

const cardRef = ref<HTMLElement | null>(null)
const isFlipped = ref(false)

const flip = () => {
  if (!cardRef.value) return
  isFlipped.value = !isFlipped.value

  gsap.to(cardRef.value, {
    rotationY: isFlipped.value ? 180 : 0,
    duration: 0.75,
    ease: 'power3.inOut',
    transformPerspective: 1200,
    transformOrigin: 'center center',
  })
}

// Subtle float animation on mount
onMounted(() => {
  if (!cardRef.value) return
  gsap.to(cardRef.value, {
    y: -8,
    repeat: -1,
    yoyo: true,
    duration: 2.8,
    ease: 'sine.inOut',
  })
})
</script>

<template>
  <section class="relative z-30 px-6 mt-0 lg:-mt-38 mb-0 flex justify-start items-left pointer-events-none">

    <!--
      Card wrapper: perspective is set here so children get a 3D space.
      The inner ref element is what actually rotates.
    -->
    <div
      class="w-full max-w-2xl pointer-events-auto cursor-pointer"
      style="perspective: 1200px;"
      @click="flip"
    >
      <!-- Rotating inner card — both faces live inside here -->
      <div
        ref="cardRef"
        class="relative w-full rounded-2xl"
        style="transform-style: preserve-3d; will-change: transform;"
      >

        <!-- ═══════════════════════════════════ FRONT FACE ═══ -->
        <div
          class="w-full bg-[#092416] rounded-2xl p-1.5
                 shadow-[0_32px_80px_-10px_rgba(9,36,22,0.55),0_4px_24px_rgba(0,0,0,0.18)]
                 border border-gold/20 relative"
          :style="{
            backgroundImage: `url(${bgTexture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backfaceVisibility: 'hidden'
          }"
        >
          <div class="border border-gold/30 rounded-xl p-8 sm:p-12 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">

            <!-- Corner ornaments -->
            <span class="absolute top-3 left-3 text-gold/30 text-xs select-none">✦</span>
            <span class="absolute top-3 right-3 text-gold/30 text-xs select-none">✦</span>
            <span class="absolute bottom-3 left-3 text-gold/30 text-xs select-none">✦</span>
            <span class="absolute bottom-3 right-3 text-gold/30 text-xs select-none">✦</span>

            <!-- Left: Branding -->
            <div class="flex flex-col items-center md:items-start text-center md:text-left gap-4 z-10">
              <span class="font-lato font-light text-[0.7rem] sm:text-xs tracking-[0.35em] text-gold uppercase">
                The Creative Dossier
              </span>
              <div class="flex flex-col gap-1">
                <h2 class="font-cormorant font-bold text-4xl sm:text-5xl text-[#ead8ae] leading-none">
                  Jay Mark
                </h2>
                <p class="font-lato font-light text-xs sm:text-sm text-gold/80 tracking-widest mt-1">
                  Web Architect &amp; Designer
                </p>
              </div>
              <span class="h-px w-20 bg-gold/30 my-1"></span>
              <p class="font-lato font-light text-xs sm:text-sm text-[#f5f0e8]/70 leading-relaxed max-w-sm">
                Crafting premium visual systems and immersive interactive spaces where aesthetic harmony meets performant logic.
              </p>
            </div>

            <!-- Right: Monogram seal -->
            <div class="flex flex-col items-center gap-6 z-10">
              <div class="w-24 h-24 rounded-full border border-gold/40 flex items-center justify-center bg-black/10 relative">
                <span class="font-cormorant font-bold text-[#ead8ae] text-3xl select-none">JM</span>
                <div class="absolute inset-[-4px] border border-dashed border-gold/20 rounded-full animate-[spin_40s_linear_infinite]"></div>
              </div>
              <p class="font-lato font-semibold text-xs tracking-[0.25em] text-gold/60 uppercase">
                Tap to reveal ✦
              </p>
            </div>

          </div>
        </div>

        <!-- ════════════════════════════════════ BACK FACE ═══ -->
        <div
          class="absolute inset-0 w-full bg-[#F9EED8] rounded-2xl p-1.5
                 shadow-[0_32px_80px_-10px_rgba(9,36,22,0.55),0_4px_24px_rgba(0,0,0,0.18)]
                 border border-gold/30"
          :style="{
            backgroundImage: `url(${bgBaige})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }"
        >
          <div class="border border-gold/40 rounded-xl p-8 sm:p-12 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden h-full">

            <!-- Corner ornaments -->
            <span class="absolute top-3 left-3 text-gold/40 text-xs select-none">✦</span>
            <span class="absolute top-3 right-3 text-gold/40 text-xs select-none">✦</span>
            <span class="absolute bottom-3 left-3 text-gold/40 text-xs select-none">✦</span>
            <span class="absolute bottom-3 right-3 text-gold/40 text-xs select-none">✦</span>

            <!-- Left: Contact details -->
            <div class="flex flex-col items-center md:items-start text-center md:text-left gap-5 z-10">
              <span class="font-lato font-light text-[0.7rem] sm:text-xs tracking-[0.35em] text-gold uppercase">
                Get In Touch
              </span>

              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-3">
                  <span class="text-gold text-sm">✉</span>
                  <span class="font-lato font-light text-sm text-forest tracking-wide">jaymark@macky.com</span>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-gold text-sm">⌨</span>
                  <span class="font-lato font-light text-sm text-forest tracking-wide">www.macky.com</span>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-gold text-sm">◎</span>
                  <span class="font-lato font-light text-sm text-forest tracking-wide">Philippines</span>
                </div>
              </div>

              <span class="h-px w-20 bg-gold/40 my-1"></span>

              <!-- Skills row -->
              <div class="flex flex-wrap gap-2">
                <span v-for="s in ['Vue.js','Three.js','TypeScript','UI/UX']" :key="s"
                  class="font-lato font-light text-[0.65rem] text-forest border border-gold/40 rounded-full px-3 py-1 tracking-wider">
                  {{ s }}
                </span>
              </div>
            </div>

            <!-- Right: Availability badge -->
            <div class="flex flex-col items-center gap-5 z-10">
              <!-- Green pulsing dot -->
              <div class="flex flex-col items-center gap-2">
                <div class="relative w-4 h-4">
                  <div class="absolute inset-0 rounded-full bg-green-500/40 animate-ping"></div>
                  <div class="w-4 h-4 rounded-full bg-green-500 border-2 border-green-300"></div>
                </div>
                <span class="font-lato font-light text-[0.65rem] text-forest/70 tracking-widest uppercase">Available</span>
              </div>

              <!-- Monogram on parchment -->
              <div class="w-20 h-20 rounded-full border border-gold/50 flex items-center justify-center bg-gold/5">
                <span class="font-cormorant font-bold text-forest text-2xl select-none">JM</span>
              </div>

              <p class="font-lato font-semibold text-xs tracking-[0.25em] text-gold/60 uppercase">
                Tap to flip back ✦
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>
</template>
