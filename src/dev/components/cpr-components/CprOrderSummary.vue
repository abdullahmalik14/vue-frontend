<template>
  <div data-component="cpr-order-summary" class="flex w-full flex-col gap-4 px-4 py-6">
    <p
      v-if="title || t('customRequest.copy.p354')"
      class="text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title || t('customRequest.copy.p354') }}
    </p>
    <slot />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
defineProps({
  title: {
    type: String,
    default: '',
  },
});
</script>
