<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import HeroSection from './components/home/HeroSection.vue'
import FloatingCards from './components/home/FloatingCards.vue'
import AboutSection from './components/home/AboutSection.vue'
import ProjectsSection from './components/home/ProjectsSection.vue'

gsap.registerPlugin(ScrollTrigger)

const scrollContainer = ref<HTMLElement | null>(null)
const projectsSec = ref<any>(null)

let mm: gsap.MatchMedia

onMounted(async () => {
  await nextTick()

  const container = scrollContainer.value
  const projectsEl = projectsSec.value?.$el as HTMLElement

  if (!container || !projectsEl) return

  mm = gsap.matchMedia()

  mm.add('(min-width: 1024px)', () => {
    const headingLeft = projectsEl.querySelector('.heading-left')
    const headingRight = projectsEl.querySelector('.heading-right')
    const ornament = projectsEl.querySelector('.heading-ornament')
    const cards = projectsEl.querySelectorAll('.project-card')
    const about = document.querySelector('.about-section')

    // Projects start below
    gsap.set(projectsEl, {
      yPercent: 100,
    })

    // Heading animation states
    gsap.set(headingLeft, {
      x: -150,
      opacity: 0,
    })

    gsap.set(headingRight, {
      x: 150,
      opacity: 0,
    })

    gsap.set(ornament, {
      opacity: 0,
      scaleX: 0,
      transformOrigin: 'center',
    })

    // Cards hidden
    gsap.set(cards, {
      y: 80,
      opacity: 0,
    })

    gsap.set(about, {
      opacity: 1,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    // Slide Projects over About
    tl.to(projectsEl, {
      yPercent: 0,
      ease: 'none',
      duration: 1,
    })

    // Fade About
    tl.to(
      about,
      {
        opacity: 0,
        visibility: 'hidden',
        pointerEvents: 'none',
        duration: 0.3,
      },
      0.6
    )

    // Selected from left
    tl.to(
      headingLeft,
      {
        x: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      },
      0.8
    )

    // Works from right
    tl.to(
      headingRight,
      {
        x: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      },
      0.8
    )

    // Ornament
    tl.to(
      ornament,
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.25,
      },
      0.9
    )

    // Cards reveal
    tl.to(
      cards,
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.4,
      },
      0.95
    )
  })

  mm.add('(max-width: 1023px)', () => {
    gsap.set(projectsEl, {
      clearProps: 'all',
    })
  })

  ScrollTrigger.refresh()
})

onBeforeUnmount(() => {
  mm?.revert()
})
</script>

<template>
  <div class="min-h-screen relative bg-[#F9EED8]">
    <div
      class="absolute inset-0 bg-[linear-gradient(to_right,#ead8ae_1px,transparent_1px),linear-gradient(to_bottom,#ead8ae_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 pointer-events-none"
    />

    <main class="relative z-10">
      <HeroSection />

      <FloatingCards />

      <!-- 200vh gives scroll space -->
    <div
  ref="scrollContainer"
  class="relative w-full lg:h-[200vh]"
>
        <!-- ABOUT -->
      <AboutSection
  class="about-section lg:sticky lg:top-0 lg:h-screen lg:flex lg:items-center w-full"
/>

        <!-- PROJECTS OVERLAY -->
        <ProjectsSection
          ref="projectsSec"
          class="lg:absolute lg:inset-0 lg:w-full lg:h-screen lg:z-20"
        />
      </div>
    </main>
  </div>
</template>