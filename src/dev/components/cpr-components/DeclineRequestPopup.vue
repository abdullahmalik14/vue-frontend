<template>
  <!-- Decline request confirm prompt (Figma 14:180057) — UI only -->
  <div data-component="decline-request-popup"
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
          {{ description || t('customRequest.copy.p579') }}
        </slot>
      </p>
    </div>

    <div class="flex items-center gap-2">
      <DashboardPrimaryButton data-action="back"
        theme="cprWaitPopupCancel"
        :text="backText || t('customRequest.copy.p016')"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton data-action="decline"
        theme="cprWaitPopupConfirm"
        :text="declineText || t('customRequest.copy.p108')"
        :wrapper-overrides="btnWrappers"
        @click="emit('decline')"
      />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

defineProps({
  title: {
    type: String,
    default: "You are about to decline @jenny’s request.",
  },
  description: {
    type: String,
    default: '',
  },
  backText: {
    type: String,
    default: '',
  },
  declineText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['back', 'decline']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
