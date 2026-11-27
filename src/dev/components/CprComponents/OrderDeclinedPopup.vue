<template>
  <!-- Order declined confirmation (Figma 14:177872) — UI only -->
  <div
    class="flex w-full max-w-[416px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <div class="flex w-full items-start justify-between gap-2">
        <Heading
          tag="h2"
          theme="custom"
          no-wrap
          add-class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
          :text="title"
        />
        <button
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
          :aria-label="closeAriaLabel"
          @click="emit('close')"
        >
          <img :src="closeIcon" alt="" class="size-6" />
        </button>
      </div>

      <div class="flex w-full flex-col gap-4">
        <Paragraph
          no-wrap
          font-size="text-base"
          font-weight="font-normal"
          font-color="text-[#344054] dark:text-[#bdb8af]"
          layout-class="w-full leading-6"
          :text="descriptionFirst"
        />
        <Paragraph
          no-wrap
          font-size="text-base"
          font-weight="font-normal"
          font-color="text-[#344054] dark:text-[#bdb8af]"
          layout-class="w-full leading-6"
          :text="descriptionSecond"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';

defineProps({
  title: {
    type: String,
    default: 'You have declined Order #123456',
  },
  descriptionFirst: {
    type: String,
    default:
      'We are sorry to see you decline @fan custom order. We will notify @fan with your decline reason.',
  },
  descriptionSecond: {
    type: String,
    default: 'Refund will be processed if any payment is made.',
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
