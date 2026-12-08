<template>
  <!-- Block user — choice (Figma 14:183009) — UI only -->
  <div data-component="block-popup"
    class="flex w-full max-w-[512px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title || t('customRequest.copy.p020') }}
      </p>
      <p
        class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ description || t('customRequest.copy.p021') }}
      </p>
    </div>

    <div class="flex w-full flex-col gap-2">
      <DashboardPrimaryButton data-action="block-custom-request"
        theme="cprBlockPopupRequestBlock"
        :text="blockCustomRequestText || t('customRequest.copy.p022')"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('block-custom-request')"
      />
      <DashboardPrimaryButton data-action="block-everything"
        theme="cprWaitPopupConfirm"
        :text="blockEverythingText || t('customRequest.copy.p015')"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('block-everything')"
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
  description: {
    type: String,
    default: '',
  },
  blockCustomRequestText: {
    type: String,
    default: '',
  },
  blockEverythingText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['block-custom-request', 'block-everything']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>