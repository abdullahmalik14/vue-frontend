<template>
  <button
    type="button"
    class="inline-flex max-w-full items-center gap-1 px-2 py-1 text-left text-[12px] font-medium leading-[18px] outline-none focus:outline-none focus-visible:outline-none"
    :class="selected
      ? 'bg-[#07F468] text-black'
      : 'bg-black text-[#07F468]'"
    @click="$emit('toggle')"
  >
    <img
      v-if="avatar"
      :src="avatar"
      alt=""
      class="h-4 w-4 shrink-0 rounded-full object-cover"
    />
    <span class="min-w-0 truncate">{{ label }}</span>
    <span v-if="selected && removable" class="shrink-0 text-[12px] leading-none" aria-hidden="true">×</span>
  </button>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  avatar: { type: String, default: '' },
  selected: { type: Boolean, default: false },
  removable: { type: Boolean, default: true },
});

defineEmits(['toggle']);
</script>
