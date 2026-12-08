<template>
  <div data-component="cpr-order-summary-request-card" class="flex w-full items-start bg-white p-2 dark:bg-[#181a1b]">
    <div class="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-5">
      <p
        v-if="title"
        class="font-semibold text-[#0C111D] dark:text-[#e8e6e3]"
      >
        {{ title }}
      </p>
      <p
        v-if="description"
        class="text-black dark:text-[#cfcac4]"
      >
        {{ description }}
      </p>
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
});
</script>
