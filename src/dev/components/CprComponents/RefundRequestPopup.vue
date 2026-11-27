<template>
  <!-- Refund request sent prompt (Figma 14:182254) — UI only -->
  <div
    class="flex w-full max-w-[416px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <div class="flex w-full items-start justify-between gap-2">
        <p
          class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ title }}
        </p>
        <button
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
          :aria-label="closeAriaLabel"
          @click="emit('close')"
        >
          <img :src="closeIcon" alt="" class="size-6" />
        </button>
      </div>
      <p
        class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        <slot>
          {{ description }}
        </slot>
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Refund request sent',
  },
  description: {
    type: String,
    default:
      'We will process your refund request for order #123456. @creator will be notified.',
  },
  closeIcon: {
    type: String,
    default: '/dev/cdn/custom-request/x-close.svg',
  },
  closeAriaLabel: {
    type: String,
    default: 'Close',
  },
});

const emit = defineEmits(['close']);
</script>
