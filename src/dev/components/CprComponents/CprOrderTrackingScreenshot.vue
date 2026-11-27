<template>
  <!-- Tracking screenshot preview (Figma 14:181875) — reuses CprIconLabel -->
  <CprIconLabel :icon="icon" :label="label">
    <div
      class="relative w-full aspect-video max-w-[18.0625rem]"
    >
      <img
        :src="src"
        :alt="alt"
        class="size-full object-cover"
      />
      <button
        type="button"
        class="absolute right-0 top-0 z-[1] inline-flex size-6 items-center justify-center border-0 bg-[#FF6C5A] p-0"
        :aria-label="expandAriaLabel"
        @click="emit('expand')"
      >
        <img :src="expandIcon" alt="" class="size-5" />
      </button>
    </div>
  </CprIconLabel>
</template>

<script setup>
import CprIconLabel from './CprIconLabel.vue';

defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: 'Tracking screenshot',
  },
  label: {
    type: String,
    default: 'Screenshot',
  },
  icon: {
    type: String,
    default: '/dev/cdn/custom-request/monitor-04.svg',
  },
  expandIcon: {
    type: String,
    default: '/dev/cdn/custom-request/expand-01.svg',
  },
  expandAriaLabel: {
    type: String,
    default: 'Expand screenshot',
  },
});

const emit = defineEmits(['expand']);
</script>
