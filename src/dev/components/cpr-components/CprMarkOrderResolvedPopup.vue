<template>
  <!-- Mark order resolved (Figma 14:180525) — UI only -->
  <div data-component="cpr-mark-order-resolved-popup"
    class="flex w-full max-w-[480px] flex-col items-start gap-6 rounded-[5px] bg-white/90 p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <Heading
        tag="h2"
        theme="custom"
        no-wrap
        add-class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        :text="title || t('customRequest.copy.p473')"
      />
      <Paragraph
        no-wrap
        font-size="text-base"
        font-weight="font-normal"
        font-color="text-[#344054] dark:text-[#bdb8af]"
        layout-class="w-full leading-6"
        :text="description || t('customRequest.copy.p474')"
      />
    </div>

    <div class="flex w-full items-center gap-2">
      <DashboardPrimaryButton data-action="back"
        theme="cprResolveBack"
        :text="backText || t('customRequest.copy.p475')"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton data-action="confirm"
        theme="cprResolveOrder"
        :text="confirmText || t('customRequest.copy.p476')"
        :wrapper-overrides="btnWrappers"
        @click="emit('confirm')"
      />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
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
  backText: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['back', 'confirm']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents !min-w-0 !flex-1' },
  { target: 'wrapper2', addClass: '!contents !min-w-0 !flex-1' },
];
</script>
