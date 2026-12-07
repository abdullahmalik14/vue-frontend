<template>
  <!-- Mark order resolved (Figma 14:180525) — UI only -->
  <div
    class="flex w-full max-w-[480px] flex-col items-start gap-6 rounded-[5px] bg-white/90 p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <Heading
        tag="h2"
        theme="custom"
        no-wrap
        add-class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        :text="title"
      />
      <Paragraph
        no-wrap
        font-size="text-base"
        font-weight="font-normal"
        font-color="text-[#344054] dark:text-[#bdb8af]"
        layout-class="w-full leading-6"
        :text="description"
      />
    </div>

    <div class="flex w-full items-center gap-2">
      <DashboardPrimaryButton
        theme="cprResolveBack"
        :text="backText"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton
        theme="cprResolveOrder"
        :text="confirmText"
        :wrapper-overrides="btnWrappers"
        @click="emit('confirm')"
      />
    </div>
  </div>
</template>

<script setup>
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'Mark order #123456 as resolved',
  },
  description: {
    type: String,
    default:
      'After the order is marked as resolved, you will not be able to chat anymore or file for a refund.',
  },
  backText: {
    type: String,
    default: 'BACK',
  },
  confirmText: {
    type: String,
    default: 'RESOLVE ORDER',
  },
});

const emit = defineEmits(['back', 'confirm']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents !min-w-0 !flex-1' },
  { target: 'wrapper2', addClass: '!contents !min-w-0 !flex-1' },
];
</script>
