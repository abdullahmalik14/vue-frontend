<template>
  <div
    class="flex w-full max-w-[555px] flex-col items-start bg-[rgba(249,250,251,0.7)] dark:bg-[#1b1d1e]/70"
  >
    <!-- Header prompt -->
    <div
      class="flex w-full flex-col gap-6 bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
    >
      <p class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]">
        {{ title }}
      </p>
      <p
        class="w-full text-base font-medium leading-6 tracking-[0.16px] text-[#303437] dark:text-[#cfcac4]"
      >
        <slot name="description">
          <template v-if="descriptionBefore">{{ descriptionBefore }}</template>
          <span
            v-if="descriptionHighlight"
            class="font-semibold"
          >{{ descriptionHighlight }}</span>
          <template v-if="descriptionAfter">{{ descriptionAfter }}</template>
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
          <DashboardPrimaryButton
            theme="cprPopupCancel"
            :text="cancelText"
            :wrapper-overrides="btnWrappers"
            @click="emit('cancel')"
          />
        </div>
        <div
          class="min-w-0 flex-1 filter drop-shadow-[3px_3px_0px_#000000] group hover:drop-shadow-[3px_3px_0px_#07F468]"
        >
          <DashboardPrimaryButton
            theme="cprPopupCreateOrder"
            :text="confirmText"
            :left-icon="confirmIcon"
            :wrapper-overrides="btnWrappers"
            @click="emit('create')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import CprOrderSummaryPricing from './CprOrderSummaryPricing.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'Confirm and create custom order',
  },
  descriptionBefore: {
    type: String,
    default:
      'Once the order is created, you can no longer change any requirements agreed upon with @fan. After @fan’s payment has been received, you will have ',
  },
  descriptionHighlight: {
    type: String,
    default: '4 weeks ',
  },
  descriptionAfter: {
    type: String,
    default: 'to provide shipping details.',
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
    default: 'Adjustment',
  },
  total: {
    type: String,
    default: '',
  },
  totalLabel: {
    type: String,
    default: 'Total',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  confirmText: {
    type: String,
    default: 'CREATE ORDER',
  },
  confirmIcon: {
    type: String,
    default: '/dev/cdn/custom-request/check-circle-broken.svg',
  },
});

const emit = defineEmits(['cancel', 'create']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!w-full !contents' },
];
</script>
