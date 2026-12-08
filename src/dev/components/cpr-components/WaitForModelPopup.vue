<template>
  <!-- Wait for @model confirm prompt (Figma 14:182251) — UI only -->
  <div data-component="wait-for-model-popup"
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
          <p v-if="bodyFirst || t('customRequest.copy.p607')">{{ bodyFirst || t('customRequest.copy.p607') }}</p>
          <p v-if="bodySecond || t('customRequest.copy.p608')">{{ bodySecond || t('customRequest.copy.p608') }}</p>
        </slot>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <DashboardPrimaryButton data-action="cancel"
        theme="cprWaitPopupCancel"
        :text="cancelText || t('customRequest.copy.p115')"
        :wrapper-overrides="btnWrappers"
        @click="emit('cancel')"
      />
      <DashboardPrimaryButton data-action="confirm"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p118')"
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
    default:
      "You are about to extend @jenny’s custom order deadline for 7 days.",
  },
  bodyFirst: {
    type: String,
    default: '',
  },
  bodySecond: {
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
