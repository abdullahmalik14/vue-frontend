<template>
  <!-- File complaint / dispute prompt (Figma 14:180524) — UI only -->
  <div data-component="file-complaint-popup"
    class="flex w-full max-w-[512px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title || t('customRequest.copy.p598') }}
      </p>
      <div
        class="flex w-full flex-col gap-4 text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        <p v-if="bodyFirst || t('customRequest.copy.p599')">{{ bodyFirst || t('customRequest.copy.p599') }}</p>
        <p v-if="bodySecond || t('customRequest.copy.p600')">{{ bodySecond || t('customRequest.copy.p600') }}</p>
      </div>
    </div>

    <div class="flex w-full items-center gap-2">
      <DashboardPrimaryButton data-action="back"
        theme="cprBlockPopupBack"
        :text="backText || t('customRequest.copy.p016')"
        custom-class="!h-10 !min-h-10 !flex-1 !min-w-[100px]"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton data-action="start-chat"
        theme="cprStartDisputeChatPopup"
        :text="startChatText || t('customRequest.copy.p127')"
        :left-icon="messageAlertIcon || iconSrc.message"
        custom-class="!min-w-[100px]"
        :wrapper-overrides="btnWrappers"
        @click="emit('start-chat')"
      />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ message: 'message-alert-square-white.svg' });

defineProps({
  title: {
    type: String,
    default: '',
  },
  bodyFirst: {
    type: String,
    default: '',
  },
  bodySecond: {
    type: String,
    default: '',
  },
  backText: {
    type: String,
    default: '',
  },
  startChatText: {
    type: String,
    default: '',
  },
  messageAlertIcon: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['back', 'start-chat']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>