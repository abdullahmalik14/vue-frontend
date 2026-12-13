<template>
  <div class="border-b border-transparent">
    <!-- Header -->
    <div class="flex justify-between items-center cursor-pointer"
      :class="toggleable ? 'cursor-pointer' : 'cursor-default'" @click="handleClick">
      <div class="flex items-center gap-2">
        <div class="flex justify-center items-center w-5 h-5">
          <img
            :src="icon"
            alt=""
            class="h-5 w-5 object-contain transition-[filter] duration-200"
            :class="iconFilterClass"
          />
        </div>
          
        <h3 class="text-base font-semibold" :class="titleColor">
          {{ title }}
        </h3>
      </div>

      <div class="flex items-center gap-2" @click.stop>
        <slot name="headerAction" />
        <div
          v-if="showChevron"
          class="flex justify-center items-center w-6 h-6 cursor-pointer"
          @click="handleClick"
        >
          <img :src="assets.chevronArrows" alt="chevron" class="transition-transform duration-300"
            :class="isOpen ? 'rotate-180' : 'rotate-0'" />
        </div>
      </div>
    </div>

    <!-- Dropdown Content -->
    <div v-if="isOpen" class="mt-3">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useCheckoutDemoAssets } from '@/dev/composables/useCheckoutDemoAssets.js';

const { assets } = useCheckoutDemoAssets();

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  titleColor: {
    type: String,
    default: "text-[#F9FAFB] dark:text-[#e5e3df]", // ✅ default to white
  },
  icon: {
    type: String,
    required: true,
  },
  iconColor: {
    type: String,
    default: "bg-[#F9FAFB] dark:bg-[#e5e3df]", // ✅ default to white bg
  },
  modelValue: {
    type: Boolean,
    default: false,
  },
  showChevron: {
    type: Boolean,
    default: true, // ✅ default show
  },
  toggleable: {
    type: Boolean,
    default: true, // ✅ default behavior unchanged
  },
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = computed(() => props.modelValue);

/** Mask + cross-origin ibb URLs render as solid squares. Img + filter keeps the glyph. */
const iconFilterClass = computed(() => {
  const color = props.iconColor || '';
  if (color.includes('344054')) {
    return '[filter:brightness(0)_saturate(100%)_invert(18%)_sepia(11%)_saturate(748%)_hue-rotate(176deg)_brightness(94%)_contrast(91%)]';
  }
  return '[filter:brightness(0)_saturate(100%)_invert(100%)]';
});

const handleClick = () => {
  if (!props.toggleable) return; // 🚫 toggle disabled
  emit("update:modelValue", !props.modelValue);
};
</script>
