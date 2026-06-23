<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import bgTexture from '@/assets/img/bg-color-texture.png';
import GridBackground from '@/components/reusable/GridBackground.vue';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: '01',
    title: 'Product design',
    description: 'End-to-end UX and UI for digital products — from early concepts and user flows to polished interfaces ready to ship. I focus on clarity, structure and details that make products easier to use.',
    icon: 'product'
  },
  {
    number: '02',
    title: 'Design systems',
    description: 'Scalable design systems with clear foundations, reusable components and practical documentation. Built to support both designers and developers, so the system stays useful beyond handoff.',
    icon: 'system'
  },
  {
    number: '03',
    title: 'Interface direction',
    description: 'Visual direction for digital products that need a distinct and consistent presence. From typography and motion to imagery and UI details, I help shape interfaces that feel cohesive and memorable.',
    icon: 'interface'
  },
  {
    number: '04',
    title: 'Web design',
    description: 'Thoughtful websites for studios, founders and brands — with a strong sense of typography, structure and visual clarity. Designed to feel considered, expressive and easy to navigate.',
    icon: 'web'
  },
  {
    number: '05',
    title: 'Brand identity',
    description: 'Visual identities and brand systems for digital products and modern businesses. Usually developed alongside the product, so brand and interface feel like one coherent experience.',
    icon: 'brand'
  },
  {
    number: '06',
    title: 'Advisory & audits',
    description: 'Focused design support for teams that need an outside perspective. UX/UI reviews, design system audits and hands-on feedback to identify gaps, sharpen decisions and move work forward.',
    icon: 'advisory'
  }
];

const processSteps = ref([
  {
    id: 1,
    title: "Discovery",
    subtitle: "Understanding Your Vision",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    description: "We start with a deep dive into your goals, brand identity, and target audience. This foundational phase ensures we create a product that truly resonates.",
    focus: ["Research", "Strategy", "Brand Audit"]
  },
  {
    id: 2,
    title: "Design",
    subtitle: "Crafting the Experience",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    description: "Our design team creates elegant, functional interfaces that blend luxury aesthetics with intuitive user experiences.",
    focus: ["UI/UX", "Prototyping", "Visual Design"]
  },
  {
    id: 3,
    title: "Development",
    subtitle: "Bringing It to Life",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    description: "Our developers build performant, scalable solutions using cutting-edge technologies and best practices.",
    focus: ["Frontend", "Backend", "Optimization"]
  }
]);

const activeIndex = ref(0);
const stepSections = ref<HTMLElement[]>([]);
const navItems = ref<HTMLElement[]>([]);
const sidebarNav = ref<HTMLElement | null>(null);

// --- the gold thread ---
const threadFill = ref<HTMLElement | null>(null);
const threadBead = ref<HTMLElement | null>(null);
const trackOffset = ref(0);
const trackHeight = ref(0);
const reduceMotion = typeof window !== 'undefined'
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false;

const toRoman = (num: number): string => {
  const map: [number, string][] = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  let n = num;
  let result = '';
  for (const [value, symbol] of map) {
    while (n >= value) { result += symbol; n -= value; }
  }
  return result;
};

const scrollToStep = (index: number) => {
  const element = document.getElementById(`step-${index}`);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Measures the row positions and animates the thread fill / bead to match
// activeIndex. Re-run whenever the active row changes, since the subtitle
// reveal changes that row's height and shifts everything below it.
const measureTrack = () => {
  const rows = navItems.value;
  if (!rows.length || !threadFill.value || !threadBead.value) return;

  const first = rows[0];
  const firstCenter = first ? first.offsetTop + first.offsetHeight / 2 : 0;
  trackOffset.value = firstCenter;

  trackHeight.value = rows.length > 1
    ? (rows.at(-1)!.offsetTop + rows.at(-1)!.offsetHeight / 2) - firstCenter
    : 0;

  const ratio = processSteps.value.length > 1
    ? activeIndex.value / (processSteps.value.length - 1)
    : 0;
  const target = trackHeight.value * ratio;
  const duration = reduceMotion ? 0 : 0.7;

  gsap.to(threadFill.value, { top: firstCenter, height: target, duration, ease: 'power3.out' });
  gsap.to(threadBead.value, { top: firstCenter + target, duration, ease: 'power3.out' });
};

const updateActiveIndex = async (index: number) => {
  activeIndex.value = index;
  await nextTick();
  measureTrack();
};

onMounted(async () => {
  await nextTick();

  stepSections.value.forEach((section, index) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onEnter: () => updateActiveIndex(index),
      onEnterBack: () => updateActiveIndex(index),
    });
  });

  measureTrack();
  window.addEventListener('resize', measureTrack);
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  window.removeEventListener('resize', measureTrack);
});

const getIcon = (icon: string) => {
  const icons: Record<string, string> = {
    product: '◇',
    system: '◈',
    interface: '◉',
    web: '◇',
    brand: '✧',
    advisory: '◎'
  };
  return icons[icon] || '◇';
};
</script>

<template>
<section
  id="projects"
  class="relative w-full min-h-screen text-[#f5f0e8] flex flex-col justify-center px-6 py-2 pb-16"
  :style="{
      backgroundImage: `url(${bgTexture})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }"
  >
    <!-- Decorative overlay grid -->
    <GridBackground color="rgba(155,133,87,0.05)" :opacity="0" />

    <!-- Soft dark vignette -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none z-0"></div>
    
    <!-- Dark bottom gradient for smooth transition -->
    <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#03180E] to-transparent pointer-events-none z-0"></div>

    <div class="relative z-10 max-w-6xl w-full mx-auto flex flex-col justify-center">

      <!-- Section Heading -->
      <div class="projects-heading flex flex-col items-center mb-8 lg:mb-12">
        <img 
          src="@/assets/img/logoMj.png" 
          alt="Logo" 
          class="w-auto h-32 sm:h-64  object-contain"
        >

        <h2
          class="font-cormorant font-bold text-primary uppercase tracking-[0.15em] leading-none"
          style="font-size: clamp(2.5rem, 5vw, 4rem);"
        >
          What I do
        </h2>

        <div class="heading-ornament flex items-center w-48 gap-3 mt-4">
          <span class="flex-1 h-px bg-gold/40"></span>
          <span class="text-gold text-xs leading-none">✦</span>
          <span class="flex-1 h-px bg-gold/40"></span>
        </div>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-2">
        <div
          v-for="service in services"
          :key="service.number"
          class="group p-8 md:p-12 bg-forest/30 backdrop-blur-sm rounded-xl border border-gold/20 hover:border-gold/60 hover:bg-forest/50 hover:shadow-[0_15px_40px_rgba(155,133,87,0.15)] transition-all duration-500 hover:-translate-y-2"
        >
        
          
          <span class="text-gold/60 text-lg font-light mb-4 block font-cormorant">{{ service.number }}</span>
            <!-- Luxury Icon -->
          <div class="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-[#092416] mb-6 transition-all duration-500 group-hover:border-gold/70 group-hover:scale-105">
            <span class="text-gold text-xl">
              {{ getIcon(service.icon) }}
            </span>
          </div>
          <h3 class="font-cormorant font-bold text-[#ead8ae] text-2xl md:text-3xl mb-6 group-hover:text-gold transition-colors duration-300">
            {{ service.title }}
          </h3>
          <p class="text-white/60 font-light text-sm md:text-xs leading-relaxed">
            {{ service.description }}
          </p>
        </div>
      </div>

    </div>
    
  </section>
  
  <!-- Process Section -->
  <section id="process" class="relative w-full bg-[#03180E]">
    <div class="flex flex-col md:flex-row font-cormorant">
      <nav ref="sidebarNav" class="sidebar-navigation md:w-[30%] p-8 md:p-12 flex flex-col justify-between items-start sticky top-0 self-start h-screen">
        <div>
          <div class="mb-16">
            <h2 class="text-[#ead8ae] text-sm uppercase tracking-[0.3em] font-light mb-2">Process</h2>
            <div class="w-16 h-px" style="background-color: #D4AF37;"></div>
          </div>
          
          <div class="relative flex flex-col gap-0">
            <!-- thread -->
            <div class="thread-track" :style="{ top: trackOffset + 'px', height: trackHeight + 'px' }"></div>
            <div ref="threadFill" class="thread-fill"></div>
            <div ref="threadBead" class="thread-bead"></div>

            <button
              v-for="(step, index) in processSteps"
              :key="step.id"
              ref="navItems"
              type="button"
              class="step-row relative w-full text-left py-6 pl-8 border-b border-white/10 cursor-pointer transition-colors duration-500"
              @click="scrollToStep(index)"
            >
              <span
                class="font-cinzel text-xs tracking-[0.18em] block mb-2 transition-colors duration-500"
                :style="{ color: activeIndex === index ? '#D4AF37' : 'rgba(255,255,255,0.3)' }"
              >
                {{ toRoman(index + 1) }}
              </span>

              <span
                class="block text-2xl md:text-3xl font-light transition-all duration-500"
                :style="{
                  color: activeIndex === index ? '#ffffff' : 'rgba(255,255,255,0.45)',
                  letterSpacing: activeIndex === index ? '0.01em' : 'normal'
                }"
              >
                {{ step.title }}
              </span>

              <span
                v-if="activeIndex === index"
                class="font-raleway block mt-3 text-[11px] tracking-[0.14em] uppercase text-white/40 font-light"
              >
                {{ step.subtitle }}
              </span>
            </button>
          </div>
        </div>
        
        <div class="text-white/30 text-xs mt-12">
          <p>© 2024 Luxury Studio. All rights reserved.</p>
        </div>
      </nav>
      
      <!-- Right Scrollable Content -->
      <main class="md:w-[70%] p-8 md:p-12">
        <div 
          v-for="(step, index) in processSteps" 
          :key="step.id"
          :id="`step-${index}`"
          ref="stepSections"
          class="min-h-screen mb-24 md:mb-32 step-section flex items-center"
        >
          <div class="step-content opacity-0 translate-y-8 transition-all duration-1000 ease-out"
               :class="{ 'opacity-100 translate-y-0': activeIndex === index }">

            <div class="mb-12">
              <span class="font-cinzel text-xs tracking-[0.22em] uppercase block mb-3" style="color: #D4AF37;">
                Plate {{ toRoman(index + 1) }}
              </span>
              <h3 class="text-4xl md:text-6xl font-light text-[#ead8ae] mb-4">{{ step.title }}</h3>
              <p class="text-xl md:text-2xl font-light" style="color: #D4AF37;">{{ step.subtitle }}</p>
            </div>

            <div class="process-divider flex items-center gap-3 mb-12">
              <span class="flex-1 h-px" style="background: rgba(212,175,55,0.2);"></span>
              <span class="w-1.5 h-1.5 border border-[#D4AF37] rotate-45 flex-shrink-0"></span>
              <span class="flex-1 h-px" style="background: rgba(212,175,55,0.2);"></span>
            </div>
            
         <div class="relative mb-12 flex items-center justify-center">
          <!-- Border Container -->
          <div
            class="inline-block border border-[#ead8ae] p-6 shadow-2xl"
            style="backdrop-filter: blur(10px);"
          >
            <div class="overflow-hidden">
              <img
                :src="step.image"
                :alt="step.title"
                class="w-[70vh] h-[50vh] md:h-[70vh] object-cover transition-transform duration-1000 ease-out"
                :style="{ transform: activeIndex === index ? 'scale(1.05)' : 'scale(1)' }"
                loading="lazy"
              >
            </div>
          </div>

          <span
            class="font-raleway absolute left-6 bottom-5 text-[11px] tracking-[0.14em] uppercase text-white/55 font-light"
          >
            Plate {{ toRoman(index + 1) }} — {{ step.title }}
          </span>
        </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 class="text-white/60 text-sm uppercase tracking-[0.2em] font-light mb-4">Description</h4>
                <p class="text-white/90 text-lg leading-relaxed font-light">{{ step.description }}</p>
              </div>
              
              <div>
                <h4 class="text-white/60 text-sm uppercase tracking-[0.2em] font-light mb-4">Focus</h4>
                <ul class="flex flex-col">
                  <li 
                    v-for="(focus, focusIndex) in step.focus" 
                    :key="focusIndex"
                    class="font-raleway flex items-center gap-3 py-2.5 border-b border-[#D4AF37]/10 text-[11px] tracking-[0.16em] uppercase text-[#ead8ae] font-light"
                  >
                    <span class="w-1.5 h-1.5 border border-[#D4AF37] rotate-45 flex-shrink-0"></span>
                    {{ focus }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </section>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}

/* the gold thread */
.thread-track {
  position: absolute;
  left: 10px;
  width: 1px;
  background: rgba(255, 255, 255, 0.1);
}
.thread-fill {
  position: absolute;
  left: 10px;
  top: 0;
  width: 1px;
  height: 0;
  background: linear-gradient(to bottom, #ead8ae, #D4AF37);
  box-shadow: 0 0 8px rgba(212, 175, 55, 0.5);
}
.thread-bead {
  position: absolute;
  left: 10px;
  top: 0;
  width: 7px;
  height: 7px;
  background: #D4AF37;
  transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 10px 2px rgba(212, 175, 55, 0.55);
}
.step-row:focus-visible {
  outline: 1px solid #D4AF37;
  outline-offset: 6px;
}

/* corner brackets draw in once their plate becomes active */
.process-bracket {
  fill: none;
  stroke: #D4AF37;
  stroke-width: 1;
  stroke-dasharray: 40;
  stroke-dashoffset: 40;
  transition: stroke-dashoffset 900ms ease 350ms;
}
.step-content.opacity-100 .process-bracket {
  stroke-dashoffset: 0;
}

.process-divider {
  opacity: 0;
  transition: opacity 900ms ease 150ms;
}
.step-content.opacity-100 .process-divider {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .process-bracket,
  .process-divider {
    transition: none !important;
  }
}

@media (max-width: 768px) {
  .sidebar-navigation {
    position: relative;
    width: 100%;
    height: auto;
  }
  
  main {
    width: 100%;
  }
}
</style>            