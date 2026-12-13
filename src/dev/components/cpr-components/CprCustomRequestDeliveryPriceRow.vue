<template>
  <!-- Label + USD price field (Figma 14:175381) -->
  <div data-component="cpr-custom-request-delivery-price-row" class="flex w-full items-start justify-between">
    <div class="flex h-11 min-w-0 flex-1 basis-0 items-center">
      <p
        class="text-lg font-medium leading-7 text-[#0C111D] dark:text-[#dbd8d3]"
      >
        {{ label }}
      </p>
    </div>
    <div class="flex min-w-0 flex-1 basis-0 flex-col">
      <DashboardTextInput
        :model-value="modelValue"
        left-span
        :left-span-text="currencyPrefix"
        :left-span-class="leftSpanClass"
        :input-class="inputClass"
        :wrapper-class="wrapperClass"
        @update:model-value="$emit('update:modelValue', $event)"
      />
      <p v-if="error" class="pt-1 text-sm font-normal leading-5 text-[#F04438]">
        {{ error }}
      </p>
    </div>
  </div>
</template>

<script setup>
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';

defineProps({
  label: {
    type: String,
    required: true,
  },
  modelValue: {
    type: [String, Number],
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
  currencyPrefix: {
    type: String,
    default: '',
  },
  leftSpanClass: {
    type: String,
    default:
      '!pl-[14px] !pr-3 !py-2.5 !font-semibold !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]',
  },
  inputClass: {
    type: String,
    default:
      'w-full max-w-full box-border !py-2.5 !pr-[14px] text-right text-base text-[#101828] dark:text-[#d6d3cd] border-none bg-transparent outline-none placeholder:text-base placeholder:text-right placeholder:text-[#667085] dark:placeholder:text-[#9e9589] placeholder:font-sans',
  },
  wrapperClass: {
    type: String,
    default:
      '!h-11 !min-h-11 !w-full !gap-0 !pl-0 !pr-0 !rounded-t-sm !bg-[rgba(255,255,255,0.3)] dark:!bg-[#181a1b]/30',
  },
});

defineEmits(['update:modelValue']);
</script>