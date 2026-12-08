<template>
  <!-- Shared settings surface (Figma 14:175321 / 14:175326) -->
  <div data-component="cpr-custom-request-setting-panel"
    class="flex w-full bg-[rgba(255,255,255,0.25)] p-4 backdrop-blur-[25px] dark:bg-[#181A1B40]"
    :class="
      layout === 'row'
        ? 'items-center gap-6'
        : 'flex-col items-start gap-6'
    "
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  /** `row` — fan-forms toggle; `stack` — your forms list */
  layout: {
    type: String,
    default: 'stack',
    validator: (v) => ['row', 'stack'].includes(v),
  },
});
</script>