<template>
  <section id="process" class="process-section w-full" style="background-color: #03180E;">
    <div class="flex flex-col md:flex-row">
      <!-- Left Sticky Navigation -->
      <nav ref="sidebarNav" class="sidebar-navigation md:w-[30%] p-8 md:p-12 flex flex-col justify-between items-start">
        <div>
          <div class="mb-16">
            <h2 class="text-white/80 text-sm uppercase tracking-[0.3em] font-light mb-2">Process</h2>
            <div class="w-16 h-px" style="background-color: #D4AF37;"></div>
          </div>
          
          <div class="relative flex flex-col gap-8 md:gap-12">
            <div class="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-white/10"></div>
            <div 
              ref="progressLine" 
              class="absolute left-4 md:left-6 top-0 w-px origin-top"
              style="background-color: #D4AF37; box-shadow: 0 0 10px #D4AF37;"
            ></div>
            
            <div 
              v-for="(step, index) in steps" 
              :key="step.id"
              ref="navItems"
              class="relative flex items-center gap-4 cursor-pointer group"
              @click="scrollToStep(index)"
            >
              <span 
                :class="[
                  'text-2xl md:text-3xl font-extralight transition-all duration-500 relative z-10',
                  activeIndex === index ? 'scale-125' : 'scale-100'
                ]"
                :style="{
                  color: activeIndex === index ? '#D4AF37' : 'rgba(255,255,255,0.4)',
                  textShadow: activeIndex === index ? '0 0 20px rgba(212, 175, 55, 0.8)' : 'none'
                }"
              >
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              
              <span 
                :class="[
                  'text-lg md:text-xl font-light whitespace-nowrap transition-all duration-500',
                  activeIndex === index ? 'opacity-100' : 'opacity-50'
                ]"
                :style="{
                  color: activeIndex === index ? '#ffffff' : 'rgba(255,255,255,0.5)'
                }"
              >
                {{ step.title }}
              </span>
            </div>
          </div>
        </div>
        
        <div class="text-white/30 text-xs mt-12">
          <p>© 2024 Luxury Studio. All rights reserved.</p>
        </div>
      </nav>
      
      <!-- Right Scrollable Content -->
      <main class="md:w-[70%] p-8 md:p-12">
        <div 
          v-for="(step, index) in steps" 
          :key="step.id"
          :id="`step-${index}`"
          ref="stepSections"
          class="min-h-screen mb-24 md:mb-32 step-section flex items-center"
        >
          <div class="step-content opacity-0 translate-y-8 transition-all duration-1000 ease-out"
               :class="{ 'opacity-100 translate-y-0': activeIndex === index }">
            <div class="mb-12">
              <h3 class="text-4xl md:text-6xl font-light text-white mb-4">{{ step.title }}</h3>
              <p class="text-xl md:text-2xl font-light" style="color: #D4AF37;">{{ step.subtitle }}</p>
            </div>
            
            <div class="relative overflow-hidden rounded-lg mb-12 shadow-2xl" style="background: rgba(255,255,255,0.05); backdrop-filter: blur(10px);">
              <img 
                :src="step.image" 
                :alt="step.title"
                class="w-[70vh] h-[50vh] md:h-[70vh] object-cover transition-transform duration-1000 ease-out"
                :style="{ transform: activeIndex === index ? 'scale(1.05)' : 'scale(1)' }"
                loading="lazy"
              >
              <div class="absolute inset-0 bg-gradient-to-t from-[#05392C]/80 to-transparent"></div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 class="text-white/60 text-sm uppercase tracking-[0.2em] font-light mb-4">Description</h4>
                <p class="text-white/90 text-lg leading-relaxed font-light">{{ step.description }}</p>
              </div>
              
              <div>
                <h4 class="text-white/60 text-sm uppercase tracking-[0.2em] font-light mb-4">Focus</h4>
                <ul class="flex flex-wrap gap-3">
                  <li 
                    v-for="(focus, focusIndex) in step.focus" 
                    :key="focusIndex"
                    class="px-4 py-2 rounded-full text-sm font-light border border-primary"
                    style="background: rgba(212, 175, 55, 0.15); "
                  >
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

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = ref([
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
const stepSections = ref([]);
const navItems = ref([]);
const progressLine = ref(null);
const sidebarNav = ref(null);

const scrollToStep = (index) => {
  const element = document.getElementById(`step-${index}`);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

onMounted(async () => {
  await nextTick();
  
  if (progressLine.value) {
    gsap.set(progressLine.value, { scaleY: 1 / steps.value.length });
  }

  stepSections.value.forEach((section, index) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onEnter: () => updateActiveIndex(index),
      onEnterBack: () => updateActiveIndex(index),
    });
  });

  ScrollTrigger.create({
    trigger: "#process",
    start: "top top",
    end: "bottom bottom",
    pin: sidebarNav.value,
    pinSpacing: false,
  });
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
});

const updateActiveIndex = (index) => {
  if (navItems.value[activeIndex.value]) {
    gsap.to(navItems.value[activeIndex.value], {
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    });
  }
  
  activeIndex.value = index;
  
  if (navItems.value[index]) {
    gsap.to(navItems.value[index], {
      scale: 1.1,
      duration: 0.5,
      ease: "power2.out"
    });
  }

  if (progressLine.value) {
    const progress = (index + 1) / steps.value.length;
    gsap.to(progressLine.value, {
      scaleY: progress,
      duration: 0.8,
      ease: "power3.out"
    });
  }
};
</script>

<style scoped>
html {
  scroll-behavior: smooth;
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
