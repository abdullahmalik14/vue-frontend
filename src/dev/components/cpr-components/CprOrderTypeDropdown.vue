<template>
  <!-- CPR orders filter — Order type (Figma 14:199306 / 14:199307) -->
  <div data-component="cpr-order-type-dropdown" class="relative inline-flex">
    <div
      ref="triggerRef"
      role="button"
      tabindex="0"
      class="inline-flex cursor-pointer select-none items-center gap-2 px-2 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      :aria-expanded="menuOpen"
      :data-state="menuOpen ? 'open' : 'closed'"
      aria-haspopup="listbox"
      @keydown.enter.prevent="onTriggerActivate"
      @keydown.space.prevent="onTriggerActivate"
    >
      <span
        class="whitespace-nowrap text-sm font-normal capitalize leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ filterLabel }}
      </span>
      <img
        :src="assets.chevron"
        alt=""
        class="size-4 shrink-0 object-contain transition-transform duration-200"
        :class="menuOpen ? 'rotate-180' : ''"
      />
    </div>

    <DropdownMenu
      v-if="triggerRef"
      ref="dropdownRef"
      :anchor="triggerRef"
      :config="dropdownConfig"
      @open="menuOpen = true"
      @close="menuOpen = false"
    >
      <div
        class="flex w-full min-w-[168px] flex-col items-start"
        role="listbox"
        :aria-label="filterLabel"
      >
        <div
          v-for="option in options"
          :key="option.value"
          class="flex w-full items-center py-px"
        >
          <button
            type="button"
            role="option"
            class="flex w-full shrink-0 items-center rounded-[6px] px-2.5 py-[9px] text-left outline-none transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            :aria-selected="modelValue === option.value"
            @click="selectOption(option.value)"
          >
            <span class="inline-flex items-center gap-2">
              <img
                :src="option.icon"
                alt=""
                class="size-4 shrink-0 object-contain"
              />
              <span
                class="whitespace-nowrap text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]"
              >
                {{ option.label }}
              </span>
            </span>
          </button>
        </div>
      </div>
    </DropdownMenu>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import DropdownMenu from '@/components/ui/dropdowns/DropdownMenu.vue';
import { useCprSrcMap } from './cprAssets.js';

const { t } = useI18n();

const props = defineProps({
  modelValue: {
    type: String,
    default: 'all',
  },
  label: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue']);

const assets = useCprSrcMap({
  chevron: 'order-type-chevron-down.svg',
  clipboard: 'order-type-clipboard.svg',
  kinks: 'order-type-kinks.svg',
  clips: 'order-type-film-02.svg',
});

const filterLabel = computed(() => props.label || t('customRequest.orders.filter.label'));

const options = computed(() => [
  { value: 'all', label: t('customRequest.orders.filter.all'), icon: assets.value.clipboard },
  { value: 'kinks', label: t('customRequest.orders.filter.kinks'), icon: assets.value.kinks },
  { value: 'clips', label: t('customRequest.orders.filter.clips'), icon: assets.value.clips },
]);

const triggerRef = ref(null);
const dropdownRef = ref(null);
const menuOpen = ref(false);

/** Figma 14:199307 — panel + list item padding (px 10, py 9, icon 16, gap 8) */
const dropdownConfig = {
  trigger: 'click',
  align: 'right',
  positionMode: 'below',
  offset: 8,
  width: 168,
  zIndexBase: 10100,
  closeOnOutsideClick: true,
  style: {
    class:
      'overflow-hidden rounded-[8px] bg-[rgba(255,255,255,0.9)] py-1 shadow-[0px_-2px_2px_rgba(0,0,0,0.1)] backdrop-blur-[12.5px] dark:bg-[rgba(24,26,27,0.9)]',
  },
};

function onTriggerActivate() {
  dropdownRef.value?.toggle?.();
}

function selectOption(value) {
  emit('update:modelValue', value);
  dropdownRef.value?.close?.();
}
</script>