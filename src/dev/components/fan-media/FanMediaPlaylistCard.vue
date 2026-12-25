<template>
  <article class="relative flex h-[250px] w-full flex-col justify-end overflow-hidden">
    <img
      :src="cover"
      :alt="title"
      class="absolute"
      :class="coverStyle ? 'max-w-none' : 'inset-0 h-full w-full object-cover'"
      :style="coverStyle || undefined"
    />
    <div class="absolute inset-0 bg-black/20"></div>
    <div class="absolute right-2 top-2 flex items-center gap-1 drop-shadow-[0_0_7px_rgba(0,0,0,0.5)]">
      <img src="/dev/cdn/fan-media/list.svg" alt="" class="h-4 w-4" />
      <span class="text-[12px] font-bold leading-[18px] text-white">{{ count }}</span>
    </div>
    <div class="relative flex w-full flex-col gap-2 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.7)_100%)] p-2">
      <p class="truncate text-[16px] font-medium leading-6 text-white">{{ title }}</p>
      <div class="flex items-center gap-3">
        <span class="flex items-center gap-1">
          <img src="/dev/cdn/fan-media/playlist-play.svg" alt="" class="h-4 w-4" />
          <span class="text-[12px] leading-normal text-[#EAECF0]">{{ videoCount }}</span>
        </span>
        <span class="flex items-center gap-1">
          <img src="/dev/cdn/fan-media/playlist-image.svg" alt="" class="h-4 w-4" />
          <span class="text-[12px] leading-normal text-[#EAECF0]">{{ imageCount }}</span>
        </span>
        <span class="flex items-center gap-1">
          <img src="/dev/cdn/fan-media/playlist-gallery.svg" alt="" class="h-4 w-4" />
          <span class="text-[12px] leading-normal text-[#EAECF0]">{{ galleryCount }}</span>
        </span>
        <span class="flex items-center gap-1">
          <img src="/dev/cdn/fan-media/playlist-audio.svg" alt="" class="h-4 w-4" />
          <span class="text-[12px] leading-normal text-[#EAECF0]">{{ audioCount }}</span>
        </span>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  cover: { type: String, required: true },
  coverStyle: { type: Object, default: null },
  title: { type: String, required: true },
  count: { type: [String, Number], required: true },
  videoCount: { type: [String, Number], required: true },
  imageCount: { type: [String, Number], required: true },
  galleryCount: { type: [String, Number], required: true },
  audioCount: { type: [String, Number], required: true },
});
</script>
