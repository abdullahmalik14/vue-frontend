<template>
  <!-- Tracking screenshot preview (Figma 14:181875) — reuses CprIconLabel -->
  <CprIconLabel data-component="cpr-order-tracking-screenshot" :icon="icon || iconSrc.monitor" :label="label || t('customRequest.copy.p523')">
    <div
      class="relative w-full aspect-video max-w-[18.0625rem]"
    >
      <img
        :src="src"
        :alt="alt || t('customRequest.copy.p522')"
        class="size-full object-cover"
      />
      <button data-action="expand"
        type="button"
        class="absolute right-0 top-0 z-[1] inline-flex size-6 items-center justify-center border-0 bg-[#FF6C5A] p-0"
        :aria-label="expandAriaLabel || t('customRequest.copy.p524')"
        @click="emit('expand')"
      >
        <img :src="expandIcon || iconSrc.expand" alt="" class="size-5" />
      </button>
    </div>
  </CprIconLabel>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import CprIconLabel from './CprIconLabel.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({
  monitor: 'monitor-04.svg',
  expand: 'expand-01.svg',
});

defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  expandIcon: {
    type: String,
    default: '',
  },
  expandAriaLabel: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['expand']);
</script>
