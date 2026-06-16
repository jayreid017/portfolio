<script setup lang="ts">
import SceneCanvas from './SceneCanvas.vue'
import idcard from '../reusable/idcard.vue'
import cmdui from '../reusable/cmdui.vue'
const steps = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Research & Strategy',
    icon: 'discover'
  },
  {
    number: '02',
    title: 'Design',
    tagline: 'User Experience & Visual Identity',
    icon: 'design'
  },
  {
    number: '03',
    title: 'Develop',
    tagline: 'Engineering & Optimization',
    icon: 'develop'
  },
  {
    number: '04',
    title: 'Launch',
    tagline: 'Testing & Deployment',
    icon: 'launch'
  }
]
</script>

<template>
  <section class="relative min-h-screen w-full overflow-hidden flex flex-col justify-start items-center gap-6 pb-16 lg:block lg:pb-0">

    <!-- 3D background -->
    <div class="absolute inset-0 z-0">
      <SceneCanvas />
    </div>

    <!-- ID card — hanging from the top-center on mobile, top-left on desktop -->
    <div class="relative z-10 pointer-events-none flex items-center justify-center w-full pt-0 lg:absolute lg:top-0 lg:left-0 lg:justify-start lg:pl-12 xl:pl-24">
      <div class="pointer-events-auto -mt-6 lg:-mt-4">
        <idcard />
      </div>
    </div>

    <!-- Hero Process/Journey block — below ID card on mobile, fully centered on desktop -->
    <div class="relative  pointer-events-none flex items-center justify-center w-full flex-grow lg:absolute lg:inset-0">
      <div class="relative w-[92%] max-w-5xl px-4  lg:mt-8 flex flex-col items-center">

        <!-- Title -->
        <h2 class="font-cormorant font-bold text-forest uppercase tracking-[0.25em] text-3xl sm:text-4xl mb-2 text-center">
          My Process
        </h2>

        <!-- Gold Ornament Divider -->
        <div class="flex items-center w-48 gap-3 mb-10 mx-auto">
          <span class="flex-1 h-px bg-gold opacity-50"></span>
          <span class="text-gold text-xs leading-none">✦</span>
          <span class="flex-1 h-px bg-gold opacity-50"></span>
        </div>

        <!-- 4 Steps Timeline Grid -->
        <div class="relative w-full pointer-events-auto mt-4">
          <!-- The Timeline line (desktop only) -->
          <div class="hidden lg:block absolute top-[5.3rem] left-[12.5%] right-[12.5%] h-px bg-[linear-gradient(90deg,transparent,rgba(155,133,87,0.45)_15%,rgba(155,133,87,0.45)_85%,transparent)] z-0">
            <!-- Midpoint dots -->
            <div class="absolute top-1/2 left-[16.67%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
            <div class="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
            <div class="absolute top-1/2 left-[83.33%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
          </div>

          <!-- Vertical Timeline line (mobile only) -->
          <div class="block sm:hidden absolute left-1/2 -translate-x-1/2 top-[5.3rem] bottom-[7rem] w-px bg-[linear-gradient(180deg,transparent,rgba(155,133,87,0.45)_15%,rgba(155,133,87,0.45)_85%,transparent)] z-0">
            <!-- Midpoint dots on mobile -->
            <div class="absolute left-1/2 top-[16.67%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
            <div class="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
            <div class="absolute left-1/2 top-[83.33%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_#9b8557]"></div>
          </div>

          <!-- Steps Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 sm:gap-y-10 lg:gap-y-0 gap-x-6 w-full relative z-10">
            <div
              v-for="step in steps"
              :key="step.number"
              class="group flex flex-col items-center text-center relative z-10 pointer-events-auto cursor-pointer"
            >
              <!-- Large background number + foreground icon container -->
              <div class="relative w-full flex flex-col items-center mb-5">
                <!-- Behind the icon is a larger number -->
                <span class="font-cormorant font-normal text-8xl text-gold/15 select-none pointer-events-none tracking-tight leading-none mb-[-1.2rem] transition-all duration-500 group-hover:scale-105 group-hover:text-gold/25">
                  {{ step.number }}
                </span>
                <!-- Foreground Circle Badge (Forest Green bg, Gold border) -->
                <div class="relative w-20 h-20 rounded-full flex items-center justify-center bg-forest border-2 border-gold/70 shadow-[0_10px_35px_rgba(26,58,42,0.25)] transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(155,133,87,0.5)]">
                  <!-- Double ring inside -->
                  <div class="absolute inset-1 rounded-full border border-gold/25 transition-all duration-500 group-hover:border-gold/45"></div>

                  <!-- SVGs -->
                  <svg v-if="step.icon === 'discover'" class="text-gold w-7 h-7 relative z-10 transition-all duration-500 group-hover:rotate-[360deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.25">
                    <circle cx="12" cy="12" r="9" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M14.5 9.5L10 14l-1.5-4.5L13 8l1.5 1.5z" />
                  </svg>

                  <svg v-else-if="step.icon === 'design'" class="text-gold w-7 h-7 relative z-10 transition-transform duration-500 group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.25">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-2-9-7-7-7 7-2 9 9-2zm0 0v-8" />
                    <circle cx="12" cy="11" r="1" />
                  </svg>

                  <svg v-else-if="step.icon === 'develop'" class="text-gold w-7 h-7 relative z-10 transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.25">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                  </svg>

                  <svg v-else-if="step.icon === 'launch'" class="text-gold w-7 h-7 relative z-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.25">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </div>
              </div>

              <!-- Step Title -->
              <h3 class="font-cormorant font-bold text-forest text-lg tracking-[0.2em] uppercase leading-none mt-2 transition-colors duration-300 group-hover:text-gold">
                {{ step.title }}
              </h3>

              <!-- Step Tagline -->
              <p class="font-lato font-light text-muted text-xs sm:text-sm tracking-wide leading-relaxed mt-2 max-w-[180px] transition-colors duration-300 group-hover:text-muted/80">
                {{ step.tagline }}
              </p>

            </div>
          </div>
        </div>

      </div>
    </div>

  </section>
</template>
