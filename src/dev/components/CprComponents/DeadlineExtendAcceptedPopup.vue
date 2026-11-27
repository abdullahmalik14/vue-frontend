<template>
  <!-- Deadline extend accepted prompt (Figma 14:180059) — UI only -->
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

      <div class="flex w-full flex-wrap items-center gap-2">
        <p
          class="shrink-0 text-base font-normal leading-6 text-[#98A2B3] line-through"
        >
          {{ oldDeadline }}
        </p>
        <div class="flex items-center gap-2">
          <p
            class="shrink-0 text-base font-medium leading-6 text-[#344054] dark:text-[#bdb8af]"
          >
            {{ newDeadline }}
          </p>
          <span
            class="inline-flex items-center justify-center rounded-[5px] bg-[#07F468] px-1 text-xs font-medium leading-[18px] text-black"
          >
            {{ badgeText }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "You have accpeted @jenny’s dealine extend request.",
  },
  oldDeadline: {
    type: String,
    default: '1 Dec, 2023',
  },
  newDeadline: {
    type: String,
    default: '30 Dec, 2023',
  },
  badgeText: {
    type: String,
    default: 'NEW DEADLINE',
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
