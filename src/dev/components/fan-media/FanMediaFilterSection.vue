<template>
  <section class="flex flex-col outline-none">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2 py-1 text-left outline-none focus:outline-none focus-visible:outline-none"
      :aria-expanded="open"
      @click="$emit('update:open', !open)"
    >
      <span class="text-[14px] font-semibold uppercase leading-5 text-[#0C111D]">
        {{ title }}
      </span>
      <span class="flex items-center gap-2">
        <span v-if="meta" class="text-[12px] font-medium leading-[18px] text-[#FF0066]">{{ meta }}</span>
        <img
          src="/dev/cdn/fan-media/chevron-up.svg"
          alt=""
          class="h-5 w-5 object-contain transition-transform duration-200"
          :class="open ? '' : 'rotate-180'"
        />
      </span>
    </button>
    <div v-if="open" class="mt-2 outline-none">
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  open: { type: Boolean, default: false },
  meta: { type: String, default: '' },
});

defineEmits(['update:open']);
</script>
