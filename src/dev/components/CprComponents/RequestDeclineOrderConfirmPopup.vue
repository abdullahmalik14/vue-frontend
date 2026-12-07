<template>
  <!-- Decline order confirm (Figma 14:199669) — UI only -->
  <div
    class="flex w-full max-w-[416px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <p
      class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title }}
    </p>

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
    default: 'Are you sure you want to decline this order?',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  confirmText: {
    type: String,
    default: 'request decline',
  },
});

const emit = defineEmits(['cancel', 'confirm']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>