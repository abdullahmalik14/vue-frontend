<template>
  <div data-component="cpr-order-summary-pricing" class="flex w-full flex-col items-end gap-3 bg-white p-4 dark:bg-[#181a1b]">
    <div class="flex w-full flex-col items-start gap-3 px-2">
      <CprOrderSummaryPricingRow
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        :label="item.label"
        :value="item.value"
        :price="item.price"
      />
    </div>

    <div
      v-if="showAdjustment"
      class="flex w-full flex-col items-start border-t border-solid border-[#D0D5DD] pl-2 pt-2 dark:border-[#3b4043]"
    >
      <div class="flex w-full items-center justify-between">
        <p class="w-32 truncate text-xs leading-[18px] text-[#0C111D] dark:text-[#e8e6e3]">
          {{ adjustmentLabel || t('customRequest.copy.p271') }}
        </p>
        <div
          class="flex min-w-6 items-center justify-center rounded-[20px] bg-[#DCFAE6] px-2 py-1 dark:bg-[#067647]/30"
        >
          <p class="whitespace-nowrap text-sm font-semibold leading-5 text-[#067647] dark:text-[#6CE9A6]">
            {{ adjustment }}
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="showConfirmButton || total"
      class="flex w-full items-center gap-3"
      :class="showConfirmButton ? 'justify-between' : 'justify-end'"
    >
      <div
        v-if="showConfirmButton"
        class="w-max pointer-events-none filter drop-shadow-[4px_3px_0px_#000000] has-[button:hover]:drop-shadow-[4px_3px_0px_#07F468]"
      >
        <DashboardPrimaryButton data-action="confirm"
          theme="cprStatusPrimary"
          :text="confirmButtonText || t('customRequest.copy.p075')"
          :left-icon="confirmButtonIcon || iconSrc.confirm"
          :wrapper-overrides="btnWrappers"
          @click="emit('confirm')"
        />
      </div>

      <div
        v-if="total"
        class="ml-auto flex items-center justify-end gap-2 whitespace-nowrap font-semibold text-[#0C111D] dark:text-[#e8e6e3]"
      >
        <p class="truncate text-xs leading-[18px]">
          {{ totalLabel || t('customRequest.copy.p515') }}
        </p>
        <p class="truncate text-2xl leading-8">
          {{ total }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import { useCprSrcMap } from './cprAssets.js';
import CprOrderSummaryPricingRow from './CprOrderSummaryPricingRow.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ confirm: 'check-circle-broken.svg' });

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  adjustmentLabel: {
    type: String,
    default: '',
  },
  adjustment: {
    type: String,
    default: '',
  },
  totalLabel: {
    type: String,
    default: '',
  },
  total: {
    type: String,
    default: '',
  },
  /** false on pending-payment step after create order */
  showConfirmButton: {
    type: Boolean,
    default: false,
  },
  confirmButtonText: {
    type: String,
    default: '',
  },
  confirmButtonIcon: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['confirm']);

const showAdjustment = computed(() => Boolean(props.adjustment));

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
