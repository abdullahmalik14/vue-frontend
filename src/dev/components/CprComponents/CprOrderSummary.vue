<template>
  <div class="flex w-full flex-col gap-4 px-4 py-6">
    <p
      v-if="title"
      class="text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title }}
    </p>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Order Summary',
  },
});
</script>
