<template>
  <!-- Custom request block confirmed (Figma 14:183011) — UI only -->
  <div data-component="block-custom-request-result-popup"
    class="flex w-full max-w-[416px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <div class="flex w-full items-start justify-between gap-2">
        <p
          class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ title || t('customRequest.copy.p003') }}
        </p>
        <button data-action="close"
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
          :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
          @click="emit('close')"
        >
          <img :src="closeIcon || iconSrc.close" alt="" class="size-6" />
        </button>
      </div>
      <CprBlockedListHint />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import CprBlockedListHint from './CprBlockedListHint.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ close: 'x-close.svg' });

defineProps({
  title: {
    type: String,
    default: '',
  },
  closeIcon: {
    type: String,
    default: '',
  },
  closeAriaLabel: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['close']);
</script>