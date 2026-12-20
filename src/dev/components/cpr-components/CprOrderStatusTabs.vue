<template>
  <div
    data-component="cpr-order-status-tabs"
    class="cpr-order-status-tabs flex h-10 items-center"
    :class="{ 'cpr-order-status-tabs--compact': compact }"
  >
    <DashboardTabs
      :model-value="modelValue"
      :tabs="resolvedTabs"
      tabs-only
      active-tab-class="bg-white text-[#344054] font-semibold"
      inactive-tab-class="bg-transparent text-[#98A2B3] font-medium hover:bg-white/60"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import DashboardTabs from '@/components/ui/nav/dashboard/DashboardTabs.vue';

const { t } = useI18n();

const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  tabs: {
    type: Array,
    default: null,
  },
  compact: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const defaultTabs = [
  { id: 'progress', label: t('customRequest.copy.p503'), count: 4 },
  { id: 'completed', label: t('customRequest.copy.p504'), count: 40 },
  { id: 'canceled', label: t('customRequest.copy.p505'), count: 4 },
  { id: 'all', label: t('customRequest.copy.p506'), count: 120 },
];

const resolvedTabs = computed(() => props.tabs ?? defaultTabs);
</script>

<style scoped>
/* Same segmented shell as XRepostPage — shared DashboardTabs, CPR tokens (Figma 14:199302) */
.cpr-order-status-tabs :deep(> div) {
  display: flex;
  align-items: center;
  height: 40px;
}

.cpr-order-status-tabs :deep(> div > div:first-child) {
  background: rgba(249, 250, 251, 0.5) !important;
  border: 1px solid #d0d5dd;
  border-radius: 5px;
  padding: 0;
  overflow: hidden;
  height: 40px;
  align-items: stretch;
}

.cpr-order-status-tabs :deep(> div > div:first-child > div) {
  border-radius: 0 !important;
  min-height: 40px;
  padding-inline: 16px;
  flex: 0 1 auto;
  gap: 2px;
}

.cpr-order-status-tabs :deep(> div > div:first-child > div:not(:last-child)) {
  border-right: 1px solid #d0d5dd;
}

.cpr-order-status-tabs :deep(> div > div:first-child > div > span:last-child) {
  position: relative;
  align-self: flex-start;
  margin-top: 8px;
  top: 0;
  font-size: 10px;
  font-weight: 400;
  line-height: 10px;
  letter-spacing: 0.25px;
}

.cpr-order-status-tabs :deep(> div > div:first-child > div.bg-white > span:last-child) {
  color: #667085;
}

/* Below 768 the filter row is narrow; keep every status tab reachable. */
.cpr-order-status-tabs--compact {
  overflow-x: auto;
}

.cpr-order-status-tabs--compact :deep(> div > div:first-child) {
  width: max-content;
  min-width: 100%;
  overflow: visible;
}

.cpr-order-status-tabs--compact :deep(> div > div:first-child > div) {
  flex: 0 0 auto;
  padding-inline: 12px;
  white-space: nowrap;
}
</style>