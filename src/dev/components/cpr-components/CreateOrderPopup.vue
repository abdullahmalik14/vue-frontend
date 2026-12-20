<template>
  <div data-component="create-order-popup"
    class="flex w-full max-w-[555px] flex-col items-start bg-[rgba(249,250,251,0.7)] dark:bg-[#1b1d1e]/70"
  >
    <!-- Header prompt -->
    <div
      class="flex w-full flex-col gap-6 bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
    >
      <p class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]">
        {{ title || t('customRequest.copy.p557') }}
      </p>
      <p
        class="w-full text-base font-medium leading-6 tracking-[0.16px] text-[#303437] dark:text-[#cfcac4]"
      >
        <slot name="description">
          <template v-if="descriptionBefore || t('customRequest.copy.p558')">{{ descriptionBefore || t('customRequest.copy.p558') }}</template>
          <span
            v-if="descriptionHighlight || t('customRequest.copy.p559')"
            class="font-semibold"
          >{{ descriptionHighlight || t('customRequest.copy.p559') }}</span>
          <template v-if="descriptionAfter || t('customRequest.copy.p560')">{{ descriptionAfter || t('customRequest.copy.p560') }}</template>
        </slot>
      </p>
    </div>

    <!-- Reused pricing (no confirm CTA — popup has its own footer actions) -->
    <CprOrderSummaryPricing
      class="!bg-white dark:!bg-[#181a1b]"
      :items="items"
      :adjustment="adjustment"
      :adjustment-label="adjustmentLabel"
      :total="total"
      :total-label="totalLabel"
      :show-confirm-button="false"
    />

    <!-- Footer actions -->
    <div
      class="flex w-full flex-col items-start bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
    >
      <div class="flex w-full items-center gap-2">
        <div class="min-w-0 flex-1">
          <DashboardPrimaryButton data-action="cancel"
            theme="cprPopupCancel"
            :text="cancelText || t('customRequest.copy.p115')"
            :wrapper-overrides="btnWrappers"
            @click="emit('cancel')"
          />
        </div>
        <div
          class="min-w-0 flex-1 filter drop-shadow-[3px_3px_0px_#000000] group hover:drop-shadow-[3px_3px_0px_#07F468] max-[374px]:flex-[1.45]"
        >
          <DashboardPrimaryButton data-action="create"
            theme="cprPopupCreateOrder"
            :text="confirmText || t('customRequest.copy.p078')"
            :left-icon="confirmIcon || iconSrc.confirm"
            custom-class="max-[374px]:!gap-1 max-[374px]:!pl-3.5 max-[374px]:!pr-1 max-[374px]:[&>span]:!gap-1 max-[374px]:[&>span>span]:!gap-1 max-[374px]:[&>span>span>span]:whitespace-nowrap"
            :wrapper-overrides="btnWrappers"
            @click="emit('create')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import CprOrderSummaryPricing from './CprOrderSummaryPricing.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ confirm: 'check-circle-broken.svg' });

defineProps({
  title: {
    type: String,
    default: '',
  },
  descriptionBefore: {
    type: String,
    default: '',
  },
  descriptionHighlight: {
    type: String,
    default: '',
  },
  descriptionAfter: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    default: () => [],
  },
  adjustment: {
    type: String,
    default: '',
  },
  adjustmentLabel: {
    type: String,
    default: '',
  },
  total: {
    type: String,
    default: '',
  },
  totalLabel: {
    type: String,
    default: '',
  },
  cancelText: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: '',
  },
  confirmIcon: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['cancel', 'create']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!w-full !contents' },
];
</script>
