<script setup lang="ts">
defineProps({
  imageUrl: {
    type: String,
    // Provide a placeholder since the user hasn't uploaded an image to public/img/ yet
    default: '/img/id.png' 
  },
  rotation: {
    type: String,
    default: '-rotate-3'
  }
})
</script>

<template>
  <div :class="['relative group cursor-pointer transition-transform duration-500 hover:scale-105', rotation]">
    
    <!-- Realistic heavy drop shadow for the massive badge -->
    <div class="absolute inset-0 bg-black/60 rounded-full blur-[20px] translate-y-6 translate-x-2 transition-all duration-500 group-hover:translate-y-10 group-hover:blur-[25px]"></div>
    
    <!-- Deep metallic rim/bezel -->
    <div class="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-3.5 bg-gradient-to-br from-[#ffffff] via-[#949a9f] to-[#2a2d32] shadow-[inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-4px_12px_rgba(0,0,0,0.7),0_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center">
      
      <!-- Inner printed area (image) -->
      <div class="relative w-full h-full rounded-full overflow-hidden bg-zinc-100 shadow-[inset_0_4px_15px_rgba(0,0,0,0.6)]">
        
        <!-- The user's image -->
        <img :src="imageUrl" alt="Profile Pin" class="w-full h-full object-cover scale-105" />
        
        <!-- 3D Domed Glass/Mylar effect -->
        <!-- Base glass reflection -->
        <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/40 mix-blend-screen pointer-events-none rounded-full"></div>
        
        <!-- Bright crescent glare at the top (simulating curved surface) -->
        <div class="absolute top-[-5%] left-[5%] w-[90%] h-[50%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-[100%] opacity-70 pointer-events-none transform scale-90"></div>
        
        <!-- Secondary reflection edge at the bottom right -->
        <div class="absolute bottom-1 right-1 w-[80%] h-[80%] bg-gradient-to-tl from-white/30 to-transparent rounded-full opacity-40 pointer-events-none translate-x-[20%] translate-y-[20%]"></div>
        
        <!-- Inner shadow to give the rim depth over the image -->
        <div class="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none"></div>
      </div>
      
    </div>

    <!-- Realistic Pin clasp/backing visible on the edge -->
    <!-- Top metal pin hinge -->
    <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-gradient-to-b from-[#d1d5db] to-[#6b7280] rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.6)] border-t border-[#f3f4f6] z-[-1]"></div>
    <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-2 h-8 bg-gradient-to-r from-[#9ca3af] to-[#4b5563] rounded-sm shadow-md z-[-2] rotate-12"></div>
    
  </div>
</template>

<style scoped>
</style>
