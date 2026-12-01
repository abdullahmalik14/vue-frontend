<template>
  <!-- Option name + price — 2 inputs per row (Figma 14:175423 / 14:175425) -->
  <div class="flex w-full items-center gap-2">
    <button
      v-if="showRemove"
      type="button"
      class="inline-flex size-5 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none cursor-pointer"
      :aria-label="removeAriaLabel"
      @click="emit('remove')"
    >
      <img :src="removeIcon" alt="" class="size-5 object-contain" />
    </button>

    <div class="flex min-w-0 flex-[1_0_0] items-end gap-2">
      <!-- Left input — brighter field (Figma bg white / 50%) -->
      <div class="flex min-w-0 flex-[1_0_0] basis-0">
        <DashboardTextInput
          :model-value="name"
          :placeholder="namePlaceholder"
          :input-class="nameInputClass"
          :wrapper-class="nameWrapperClass"
          @update:model-value="emit('update:name', $event)"
        />
      </div>

      <!-- Right input — default dashboard tint (Figma bg white / 30%) -->
      <div
        class="flex min-w-0 max-w-[300px] flex-[1_0_0] basis-0 shrink-0"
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
      </div>
    </div>
  </div>
</template>

<script setup>
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';

defineProps({
  name: {
    type: String,
    default: '',
  },
  price: {
    type: [String, Number],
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
    default: 'USD$',
  },
  removeIcon: {
    type: String,
    default: '/dev/cdn/custom-request/minus-circle.svg',
  },
  removeAriaLabel: {
    type: String,
    default: 'Remove option',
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