<template>
  <!-- Option name + price — 2 inputs per row (Figma 14:175423 / 14:175425) -->
  <div data-component="cpr-custom-request-option-row" class="flex w-full items-start gap-2">
    <button data-action="remove"
      v-if="showRemove"
      type="button"
      class="mt-3 inline-flex size-5 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      :aria-label="removeAriaLabel || t('customRequest.copy.p450')"
      @click="emit('remove')"
    >
      <img :src="removeIcon || iconSrc.remove" alt="" class="size-5 object-contain" />
    </button>

    <div class="flex min-w-0 flex-[1_0_0] items-start gap-2">
      <!-- Left input — brighter field (Figma bg white / 50%) -->
      <div class="flex min-w-0 flex-[1_0_0] basis-0 flex-col">
        <DashboardTextInput
          :model-value="name"
          :placeholder="namePlaceholder"
          :input-class="nameInputClass"
          :wrapper-class="nameWrapperClass"
          @update:model-value="emit('update:name', $event)"
        />
        <p v-if="nameError" class="pt-1 text-sm font-normal leading-5 text-[#F04438]">
          {{ nameError }}
        </p>
      </div>

      <!-- Right input — default dashboard tint (Figma bg white / 30%) -->
      <div
        class="flex min-w-0 max-w-[300px] flex-[1_0_0] basis-0 shrink-0 flex-col"
      >
        <DashboardTextInput
          :model-value="price"
          left-span
          :left-span-text="currencyPrefix"
          :left-span-class="priceLeftSpanClass"
          :input-class="priceInputClass"
          :wrapper-class="priceWrapperClass"
          @update:model-value="emit('update:price', $event)"
        />
        <p v-if="priceError" class="pt-1 text-sm font-normal leading-5 text-[#F04438]">
          {{ priceError }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ remove: 'minus-circle.svg' });

defineProps({
  name: {
    type: String,
    default: '',
  },
  price: {
    type: [String, Number],
    default: '',
  },
  nameError: {
    type: String,
    default: '',
  },
  priceError: {
    type: String,
    default: '',
  },
  showRemove: {
    type: Boolean,
    default: true,
  },
  namePlaceholder: {
    type: String,
    default: '',
  },
  currencyPrefix: {
    type: String,
    default: '',
  },
  removeIcon: {
    type: String,
    default: '',
  },
  removeAriaLabel: {
    type: String,
    default: '',
  },
  nameInputClass: {
    type: String,
    default:
      'w-full max-w-full box-border !py-2.5 !px-[14px] text-left text-base text-[#101828] dark:text-[#d6d3cd] border-none !bg-transparent outline-none',
  },
  nameWrapperClass: {
    type: String,
    default:
      '!h-11 !min-h-11 !w-full !items-center !gap-0 !rounded-t-sm !border-b !border-[#D0D5DD] !bg-[rgba(255,255,255,0.5)] !shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] dark:!border-[#3b4043] dark:!bg-[rgba(24,26,27,0.5)]',
  },
  priceLeftSpanClass: {
    type: String,
    default:
      '!pl-[14px] !pr-3 !py-2.5 !font-semibold !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]',
  },
  priceInputClass: {
    type: String,
    default:
      'w-full max-w-full box-border !py-2.5 !pr-[14px] text-right text-base text-[#101828] dark:text-[#d6d3cd] border-none !bg-transparent outline-none',
  },
  priceWrapperClass: {
    type: String,
    default:
      '!h-11 !min-h-11 !w-full !gap-0 !pl-0 !pr-0 !rounded-t-sm !border-b !border-[#D0D5DD] !bg-[rgba(255,255,255,0.3)] !shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] dark:!border-[#3b4043] dark:!bg-[rgba(24,26,27,0.3)]',
  },
});

const emit = defineEmits(['update:name', 'update:price', 'remove']);
</script>