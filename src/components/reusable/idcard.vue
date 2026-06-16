<template>
  <div class="flex font-dmsans">
    <!-- Background card (dark green) -->
    <div class="relative w-[260px] flex flex-col items-center origin-top animate-swing [--card-scale:1] max-md:[--card-scale:0.99] max-[480px]:[--card-scale:0.6]">
      <div
        class="absolute rounded-[18px] w-[240px] h-[340px] bg-[#0c3800] top-[140px] -left-[18px] -rotate-6 overflow-hidden flex items-end p-5 z-1"
        :style="{
          backgroundImage: `url(${bgTexture})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }"
      >
        <span class="font-syne font-extrabold text-[68px] text-white/15 tracking-[-2px] leading-none whitespace-nowrap rotate-0">Welkin</span>
      </div>

      <!-- Lanyard + clip -->
      <div class="flex flex-col items-center z-10">
        <div
          class="w-[50px] h-[102px] rounded-[5px] shadow-[10px_22px_30px_rgba(100,100,100,0.55),10px_4px_12px_rgba(97,97,97,0.3)]"
          :style="{
            backgroundImage: `url(${bgTexture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }"
        />
        <div class="flex flex-col items-center -mt-[2px]">
          <div class="w-[18px] h-[18px] border-[3px] border-[#6b7280] rounded-full bg-transparent" />
          <div class="w-[14px] h-[22px] border-[3px] border-t-0 border-[#6b7280] rounded-b-[8px] bg-transparent -mt-[2px]" />
        </div>
      </div>

      <!-- Front card -->
      <div
        class="relative w-[260px] bg-[#F9EED8] pb-3.5 rounded-[18px] flex flex-col items-center shadow-[10px_22px_30px_rgba(100,100,100,0.55),10px_4px_12px_rgba(97,97,97,0.3)] z-5 mt-1"
        :style="{
          backgroundImage: `url(${bgBaige})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }"
      >
      <div class="border-1 border-[#A98247]/60 rounded-[13px] m-[6px] w-[calc(100%-13px)] flex flex-col items-center pb-2">
        <div class="w-[14px] h-[14px]  bg-[#0a0a0a] rounded-full mt-[12px] mb-[10px] mx-auto shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)]" />

        <header class="flex items-start gap-[2px] mb-3 px-[18px] self-start">
          <span class="font-syne font-extrabold text-[38px] text-[#111] tracking-[-1.5px] leading-none text-[#A98247]">Macky</span>
          <span class="text-[11px] text-[#111] font-semibold mt-1.5">®</span>
        </header>

        <div class="w-[200px] h-[190px] overflow-hidden rounded-[8px] grayscale shrink-0">
          <img
            class="w-full h-full object-cover object-top"
            src="/img/id.png"
            alt="Henry Clark"
          />
        </div>

        <div class="self-start pt-2.5 px-4 pb-0">
          <p class="font-dmsans font-semibold text-[15px] text-[#111] m-0 leading-[1.2]">Jay Mark</p>
          <p class="text-[10px] text-[#A98247] mt-[2px] font-normal">Web Developer</p>
        </div>

        <footer class="flex justify-between items-end pt-2 px-3.5 pb-0 w-full border-t border-[#d1d5db] mt-2.5 box-border gap-1">
          <div class="flex flex-col gap-[1px] flex-1">
            <span class="text-[7px] text-[#A98247] font-medium uppercase tracking-[0.3px]">UI/UX</span>
            <span class="text-[7px] text-[#374151] font-medium">That Works</span>
          </div>
          <div class="flex flex-col gap-[1px] flex-1">
            <span class="text-[7px] text-[#A98247] font-medium uppercase tracking-[0.3px]">Design + Code</span>
            <span class="text-[7px] text-[#374151] font-medium">Seamlessly</span>
          </div>
          <div class="flex flex-col gap-[1px] flex-1 items-end">
            <span class="text-[7px] text-[#374151] font-medium">www.macky.com</span>
          </div>
        </footer>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import bgTexture from '@/assets/img/bg-color-texture.png'
import bgBaige from '@/assets/img/bg-color-texture-baige.png'
</script>

<style scoped>

</style>