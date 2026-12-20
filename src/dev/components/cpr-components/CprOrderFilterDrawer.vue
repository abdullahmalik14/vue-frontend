<template>
  <!-- CPR mobile order filter drawer (Figma 14:164776) -->
  <BasePopup
    :model-value="modelValue"
    :popup-config="popupConfig"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div
      data-component="cpr-order-filter-drawer"
      class="flex h-full w-full flex-col bg-[#EAECF0] dark:bg-[#0C111D]"
    >
      <header class="flex h-14 shrink-0 items-center justify-between bg-slate-100/90 bg-gradient-to-t from-white/90 to-white/0 px-2 backdrop-blur-lg dark:bg-[#181a1b] dark:bg-none">
        <button
          type="button"
          data-action="close-order-filter"
          class="inline-flex size-10 items-center justify-start border-0 bg-transparent p-0"
          :aria-label="t('customRequest.orders.filter.back')"
          @click="closeDrawer"
        >
          <img :src="backIcon" alt="" class="size-4 object-contain" />
        </button>
        <h1 class="text-base font-medium leading-6 text-[#344054] dark:text-[#dbd8d3]">
          {{ t('customRequest.orders.header.filter') }}
        </h1>
        <button
          type="button"
          class="inline-flex size-10 items-center justify-end border-0 bg-transparent p-0"
          :aria-label="t('customRequest.orders.header.filter')"
          @click="closeDrawer"
        >
          <svg class="size-5 text-[#667085] dark:text-[#9e9589]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M2.5 3.333h15L11.667 10.5v5.417L8.333 17.5v-7L2.5 3.333Z" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </header>

      <div class="flex min-h-0 flex-1 flex-col bg-[#EAECF0] px-2 pb-2 pt-2 dark:bg-[#0C111D]">
        <section class="flex flex-col gap-0">
          <h2 class="py-2 text-xs font-semibold uppercase leading-[18px] tracking-[0.3px] text-[#667085] dark:text-[#9e9589]">
            {{ t('customRequest.orders.filter.orderBy') }}
          </h2>
          <BaseRadio
            v-for="option in statusOptions"
            :key="option.value"
            :model-value="status"
            :value="option.value"
            name="cpr-filter-order-by"
            :label="option.label"
            :id="`cpr-filter-status-${option.value}`"
            theme="cprFilter"
            radio-label-class="min-h-10"
            @update:model-value="emit('update:status', $event)"
          >
            <span class="inline-flex items-center justify-start gap-1 self-stretch">
              <span class="justify-start text-xs font-medium leading-4 text-gray-500">{{ option.label }}</span>
              <span class="inline-flex w-3 items-center justify-start self-stretch text-[8px] font-normal tracking-tight text-rose-600">{{ option.count }}</span>
            </span>
          </BaseRadio>
        </section>

        <section class="mt-2 flex flex-col">
          <h2 class="py-2 text-xs font-semibold uppercase leading-[18px] tracking-[0.3px] text-[#667085] dark:text-[#9e9589]">
            {{ t('customRequest.orders.filter.sortBy') }}
          </h2>
          <BaseRadio
            v-for="option in sortOptions"
            :key="option.value"
            :model-value="orderType"
            :value="option.value"
            name="cpr-filter-sort-by"
            :label="option.label"
            :id="`cpr-filter-sort-${option.value}`"
            theme="cprFilter"
            radio-label-class="min-h-10"
            @update:model-value="emit('update:orderType', $event)"
          >
            <span class="inline-flex items-center justify-start gap-1 self-stretch">
              <span class="justify-start text-xs font-medium leading-4 text-gray-500">{{ option.label }}</span>
              <span class="inline-flex w-3 items-center justify-start self-stretch text-[8px] font-normal tracking-tight text-rose-600">{{ option.count }}</span>
            </span>
          </BaseRadio>
        </section>

      </div>

      <footer class="flex w-full shrink-0 items-end justify-center gap-4 bg-white dark:bg-[#181a1b]">
        <DashboardPrimaryButton
          data-action="reset-order-filter"
          theme="cprFilterReset"
          :text="t('customRequest.orders.filter.reset')"
          :left-icon="resetIcon"
          :wrapper-overrides="resetBtnWrappers"
          @click="emit('reset')"
        />
        <DashboardPrimaryButton
          data-action="apply-order-filter"
          theme="cprFilterApply"
          :text="t('customRequest.orders.filter.apply')"
          :wrapper-overrides="applyBtnWrappers"
          @click="closeDrawer"
        >
          <template #leftIcon>
            <svg class="size-5 shrink-0 text-green-500 group-hover:text-black" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 11.0857V12.0057C21.9988 14.1621 21.3005 16.2604 20.0093 17.9875C18.7182 19.7147 16.9033 20.9782 14.8354 21.5896C12.7674 22.201 10.5573 22.1276 8.53447 21.3803C6.51168 20.633 4.78465 19.2518 3.61096 17.4428C2.43727 15.6338 1.87979 13.4938 2.02168 11.342C2.16356 9.19029 2.99721 7.14205 4.39828 5.5028C5.79935 3.86354 7.69279 2.72111 9.79619 2.24587C11.8996 1.77063 14.1003 1.98806 16.07 2.86572M22 4L12 14.01L9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </template>
        </DashboardPrimaryButton>
      </footer>
    </div>
  </BasePopup>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import BaseRadio from '@/components/forms/radio/dashboard/BaseRadio.vue';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';
import { useCprAsset } from './cprAssets.js';

const { t } = useI18n();
const { url: resetIcon } = useCprAsset('refresh-ccw-02.svg');
const { url: backIcon } = useCprAsset('chevron-left.svg');

defineProps({
  modelValue: { type: Boolean, default: false },
  status: { type: String, required: true },
  orderType: { type: String, required: true },
  statusOptions: { type: Array, required: true },
  sortOptions: { type: Array, required: true },
});

const emit = defineEmits(['update:modelValue', 'update:status', 'update:orderType', 'reset']);

const popupConfig = computed(() => createDashboardSidebarSlideInConfig({
  from: 'right',
  offset: '0px',
  width: '100%',
  height: '100%',
  verticalAlign: 'stretch',
  shouldShowOverlay: false,
  shouldCloseOnOutsideClick: false,
  shouldCloseOnEscape: true,
  shouldLockBodyScroll: true,
  scrollable: false,
  speed: '300ms',
  closeSpeed: '300ms',
  forceZIndex: 12000,
  customClass: 'bg-[#EAECF0] dark:bg-[#0C111D]',
}));

const resetBtnWrappers = [
  { target: 'wrapper1', addClass: 'min-w-0 flex-1' },
  { target: 'wrapper2', addClass: 'w-full' },
];

const applyBtnWrappers = [
  { target: 'wrapper1', addClass: 'min-w-0 flex-1 self-stretch' },
  { target: 'wrapper2', addClass: 'h-full w-full flex-1 self-stretch' },
];

function closeDrawer() {
  emit('update:modelValue', false);
}
</script>
