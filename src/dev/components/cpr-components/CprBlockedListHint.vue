<template>
  <p data-component="cpr-blocked-list-hint" class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
    <span>{{ textBeforeLink || t('customRequest.copy.p068') }}</span>
    <span class="text-[#667085] underline decoration-solid dark:text-[#9e9589]">{{ linkText || t('customRequest.copy.p013') }}</span>
    <span>{{ textAfterLink || t('customRequest.copy.p011') }}</span>
  </p>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
defineProps({
  textBeforeLink: {
    type: String,
    default: '',
  },
  linkText: {
    type: String,
    default: '',
  },
  textAfterLink: {
    type: String,
    default: '',
  },
});
</script>