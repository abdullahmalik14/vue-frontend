<template>
  <!-- Block user — choice (Figma 14:183009) — UI only -->
  <div
    class="flex w-full max-w-[512px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <p
        class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ description }}
      </p>
    </div>

    <div class="flex w-full flex-col gap-2">
      <DashboardPrimaryButton
        theme="cprBlockPopupRequestBlock"
        :text="blockCustomRequestText"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('block-custom-request')"
      />
      <DashboardPrimaryButton
        theme="cprWaitPopupConfirm"
        :text="blockEverythingText"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('block-everything')"
      />
    </div>
  </div>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'Block @mangoes?',
  },
  description: {
    type: String,
    default:
      'you can block @mangoes from sending custom request or block them from interacting with you entirely.',
  },
  blockCustomRequestText: {
    type: String,
    default: 'Block @mangoes from sending custom request',
  },
  blockEverythingText: {
    type: String,
    default: 'Block @mangoes on everything',
  },
});

const emit = defineEmits(['block-custom-request', 'block-everything']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>