<template>
  <!-- Nested list panel — delivery / additional options (Figma 14:175377 / 14:175421) -->
  <div data-component="cpr-custom-request-form-block-panel"
    class="relative isolate flex w-full flex-col gap-6 bg-[rgba(255,255,255,0.25)] p-4"
  >
    <div class="flex w-full flex-col gap-6 backdrop-blur-[25px]">
      <slot />
    </div>
    <div v-if="$slots.footer" class="relative z-[1] shrink-0">
      <slot name="footer" />
    </div>
  </div>
</template>