<template>
  <!-- Decline order confirm (Figma 14:199669) — UI only -->
  <div data-component="request-decline-order-confirm-popup"
    class="flex w-full max-w-[416px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <p
      class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title || t('customRequest.copy.p606') }}
    </p>

    <div class="flex items-center gap-2">
      <DashboardPrimaryButton data-action="cancel"
        theme="cprWaitPopupCancel"
        :text="cancelText || t('customRequest.copy.p115')"
        :wrapper-overrides="btnWrappers"
        @click="emit('cancel')"
      />
      <DashboardPrimaryButton data-action="confirm"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p131')"
        :wrapper-overrides="btnWrappers"
        @click="emit('confirm')"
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
    default: '',
  },
  cancelText: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['cancel', 'confirm']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>