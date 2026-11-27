<template>
  <!-- Wait for @model confirm prompt (Figma 14:182251) — UI only -->
  <div
    class="flex w-full max-w-[416px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <div
        class="flex w-full flex-col gap-4 text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        <slot name="body">
          <p v-if="bodyFirst">{{ bodyFirst }}</p>
          <p v-if="bodySecond">{{ bodySecond }}</p>
        </slot>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <DashboardPrimaryButton
        theme="cprWaitPopupCancel"
        :text="cancelText"
        :wrapper-overrides="btnWrappers"
        @click="emit('cancel')"
      />
      <DashboardPrimaryButton
        theme="cprWaitPopupConfirm"
        :text="confirmText"
        :wrapper-overrides="btnWrappers"
        @click="emit('confirm')"
      />
    </div>
  </div>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default:
      "You are about to extend @jenny’s custom order deadline for 7 days.",
  },
  bodyFirst: {
    type: String,
    default:
      '@Jenny is required to provide tracking detail within the 14-day grace period. We strongly encourage you to message @creator to follow up on the progress.',
  },
  bodySecond: {
    type: String,
    default:
      'You will not be able to request a refund once you confirm to wait. If @creator still doesn’t upload the clip within this period, the order will be canceled, and you will be refunded.',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  confirmText: {
    type: String,
    default: 'Confirm',
  },
});

const emit = defineEmits(['cancel', 'confirm']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
