<template>
  <div data-component="cpr-order-payment"
    class="flex w-full flex-col gap-4 bg-[rgba(255,255,255,0.5)] p-4 dark:bg-white/5"
  >
    <p
      v-if="title || t('customRequest.copy.p331')"
      class="text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title || t('customRequest.copy.p331') }}
    </p>

    <div
      v-if="$slots.primary || $slots.secondary"
      class="flex w-full items-start gap-4"
    >
      <div v-if="$slots.primary" class="min-w-0 flex-1">
        <slot name="primary" />
      </div>
      <div v-if="$slots.secondary" class="min-w-0 flex-1">
        <slot name="secondary" />
      </div>
    </div>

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
