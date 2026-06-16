<script setup lang="ts">
// About Me section — no external deps needed
</script>

<template>
  <section id="about" class="relative w-full pt-12 pb-32 px-6 overflow-hidden">

    <!-- Faint top separator line -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gold opacity-30"></div>

    <div class="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

      <!-- Left vertical heading (Desktop only) -->
      <div class="hidden lg:flex flex-col items-center justify-center shrink-0 self-stretch select-none pointer-events-none pr-12 border-r border-gold/25 mr-4">
     
        <h2 class="font-cormorant font-extrabold text-forest leading-none uppercase tracking-[0.15em]" style="font-size: clamp(3rem, 6vw, 10rem); writing-mode: vertical-rl; transform: rotate(180deg);">
          ABOUT ME
        </h2>
        <span class="text-gold text-lg mt-12 animate-pulse">✦</span>
      </div>

      <!-- Right side containing the rest of the layout -->
      <div class="flex-grow w-full">
        <!-- Mobile section heading (visible only on mobile/tablet) -->
        <div class="lg:hidden flex flex-col items-center mb-12">
          <span class="font-lato font-light text-sm tracking-[0.35em] text-gold uppercase mb-3">Get to know me</span>
          <h2 class="font-cormorant font-extrabold text-forest leading-none uppercase" style="font-size: clamp(2.5rem, 6vw, 4rem);">
            ABOUT ME
          </h2>
          <!-- Ornament -->
          <div class="flex items-center w-48 gap-3 mt-4">
            <span class="flex-1 h-px bg-gold opacity-50"></span>
            <span class="text-gold text-xs leading-none">✦</span>
            <span class="flex-1 h-px bg-gold opacity-50"></span>
          </div>
        </div>

        <!-- Two-column layout -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <!-- Left — avatar / decorative card -->
          <div class="flex justify-center lg:justify-end">
            <div class="relative">
              <!-- Offset shadow card -->
              <div class="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-gold opacity-20"></div>
              <!-- Main card -->
              <div class="relative rounded-2xl overflow-hidden border border-gold/30 bg-[#f5f0e8]/80 backdrop-blur-sm shadow-xl w-72 h-80 sm:w-80 sm:h-96 flex flex-col items-center justify-center gap-6 px-8">
                <!-- Monogram -->
                <div class="w-28 h-28 rounded-full border-2 border-gold/60 flex items-center justify-center bg-forest/5">
                  <span class="font-cormorant font-bold text-forest" style="font-size: 3.2rem; line-height:1;">JM</span>
                </div>
                <!-- Divider -->
                <div class="flex items-center w-full gap-3">
                  <span class="flex-1 h-px bg-gold opacity-40"></span>
                  <span class="text-gold text-[0.6rem] leading-none">✦</span>
                  <span class="flex-1 h-px bg-gold opacity-40"></span>
                </div>
                <!-- Role badge -->
                <div class="text-center">
                  <p class="font-lato font-bold text-forest tracking-[0.18em] text-sm">{ MACKY }</p>
                  <p class="font-lato font-light text-muted text-xs tracking-widest mt-1">Developer & Designer</p>
                </div>
                <!-- Floating corner ornament -->
                <span class="absolute top-4 right-5 text-gold opacity-40 text-lg">✦</span>
                <span class="absolute bottom-4 left-5 text-gold opacity-40 text-lg">✦</span>
              </div>
            </div>
          </div>

          <!-- Right — bio text + stats -->
          <div class="flex flex-col gap-8">

            <!-- Bio paragraph -->
            <div class="space-y-5">
              <p class="font-lato font-light text-muted leading-relaxed text-base lg:text-lg">
                Hi! I'm <span class="font-bold text-forest">Jay Mark</span>, a passionate developer and creative designer
                based in the Philippines. I craft beautiful digital experiences that blend
                thoughtful design with clean, performant code.
              </p>
              <p class="font-lato font-light text-muted leading-relaxed text-base lg:text-lg">
                I specialize in building modern web applications with a focus on
                aesthetics, smooth interactions, and real-world usability. When I'm not
                coding, you'll find me sketching ideas or exploring new design systems.
              </p>
            </div>

            <!-- Divider -->
            <div class="flex items-center w-full gap-3">
              <span class="flex-1 h-px bg-gold opacity-30"></span>
              <span class="text-gold text-[0.6rem] leading-none">✦</span>
              <span class="flex-1 h-px bg-gold opacity-30"></span>
            </div>

            <!-- Stats row -->
            <div class="grid grid-cols-3 gap-4">
              <div class="flex flex-col items-center gap-1 p-4 rounded-xl bg-[#f5f0e8]/70 border border-gold/20 backdrop-blur-sm">
                <span class="font-cormorant font-bold text-forest text-4xl leading-none">3+</span>
                <span class="font-lato font-light text-muted text-xs tracking-widest text-center">Years Coding</span>
              </div>
              <div class="flex flex-col items-center gap-1 p-4 rounded-xl bg-[#f5f0e8]/70 border border-gold/20 backdrop-blur-sm">
                <span class="font-cormorant font-bold text-forest text-4xl leading-none">20+</span>
                <span class="font-lato font-light text-muted text-xs tracking-widest text-center">Projects Built</span>
              </div>
              <div class="flex flex-col items-center gap-1 p-4 rounded-xl bg-[#f5f0e8]/70 border border-gold/20 backdrop-blur-sm">
                <span class="font-cormorant font-bold text-forest text-4xl leading-none">∞</span>
                <span class="font-lato font-light text-muted text-xs tracking-widest text-center">Coffee Cups</span>
              </div>
            </div>

            <!-- Skills tags -->
            <div class="flex flex-wrap gap-2">
              <span v-for="skill in skills" :key="skill"
                class="font-lato font-light text-xs text-forest border border-gold/40 rounded-full px-4 py-1.5 tracking-wider bg-[#f5f0e8]/50 hover:bg-gold/10 hover:border-gold/70 transition-colors duration-300 cursor-default">
                {{ skill }}
              </span>
            </div>

            <!-- CTA -->
            <div class="flex gap-4 mt-2">
              <a href="#contact"
                class="font-lato font-bold text-sm tracking-[0.15em] text-[#f5f0e8] bg-forest px-7 py-3 rounded-full hover:bg-forest/80 transition-colors duration-300 uppercase">
                Hire Me
              </a>
              <a href="#projects"
                class="font-lato font-light text-sm tracking-[0.15em] text-forest border border-forest/40 px-7 py-3 rounded-full hover:border-forest hover:bg-forest/5 transition-colors duration-300 uppercase">
                My Work
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- Faint bottom separator line -->
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gold opacity-30"></div>
  </section>
</template>

<script lang="ts">
export default {
  data() {
    return {
      skills: [
        'Vue.js', 'TypeScript', 'Three.js', 'Tailwind CSS',
        'Node.js', 'Figma', 'UI/UX Design', 'REST APIs',
      ],
    }
  },
}
</script>
