<template>
  <div data-component="cpr-order-summary-pricing-row" class="flex w-full items-start gap-[5px]">
    <p class="min-w-0 flex-1 text-xs leading-[18px] text-[#0C111D] dark:text-[#e8e6e3]">
      {{ label }}
    </p>
    <div class="flex min-w-0 flex-1 items-start pl-2">
      <p class="min-w-0 flex-1 text-xs font-semibold leading-[18px] text-[#0C111D] dark:text-[#e8e6e3]">
        {{ value }}
      </p>
    </div>
    <p
      class="min-w-0 flex-1 truncate text-right text-sm font-semibold leading-5 text-[#0C111D] dark:text-[#e8e6e3]"
    >
      {{ price }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    default: '',
  },
  price: {
    type: String,
    default: '',
  },
});
</script>
