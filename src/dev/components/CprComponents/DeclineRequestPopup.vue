<template>
  <!-- Decline request confirm prompt (Figma 14:180057) — UI only -->
  <div
    class="flex w-full max-w-[416px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <p
        class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        <slot>
          {{ description }}
        </slot>
      </p>
    </div>

    <div class="flex items-center gap-2">
      <DashboardPrimaryButton
        theme="cprWaitPopupCancel"
        :text="backText"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton
        theme="cprWaitPopupConfirm"
        :text="declineText"
        :wrapper-overrides="btnWrappers"
        @click="emit('decline')"
      />
    </div>
  </div>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: "You are about to decline @jenny’s request.",
  },
  description: {
    type: String,
    default:
      '@Jenny will have to adhere to the original delivery time but may opt to decline the order.',
  },
  backText: {
    type: String,
    default: 'Back',
  },
  declineText: {
    type: String,
    default: 'Decline',
  },
});

const emit = defineEmits(['back', 'decline']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
