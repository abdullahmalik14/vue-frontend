<template>
  <!-- CPR orders table row ⋮ menu (Figma 14:199313) -->
  <div data-component="cpr-order-row-more-menu" class="relative inline-flex shrink-0">
    <button
      ref="triggerRef"
      type="button"
      class="inline-flex h-14 w-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      :aria-label="menuAriaLabel"
      :aria-expanded="menuOpen"
      :data-state="menuOpen ? 'open' : 'closed'"
      aria-haspopup="menu"
      @click.stop
    >
      <img :src="moreIcon" alt="" class="h-[15px] w-[4px] object-contain" />
    </button>

    <DropdownMenu
      v-if="triggerRef"
      ref="dropdownRef"
      :anchor="triggerRef"
      :config="dropdownConfig"
      @open="menuOpen = true"
      @close="menuOpen = false"
    >
      <div
        class="flex w-full flex-col items-start"
        :class="role === 'fan' ? 'min-w-[217px]' : 'min-w-[284px]'"
        role="menu"
        :aria-label="menuAriaLabel"
      >
        <div
          v-for="(item, index) in menuItems"
          :key="item.action"
          class="flex w-full items-center py-px"
          :class="role === 'fan' && index === 0 ? 'border-b border-[#EAECF0] dark:border-[#353a3c]' : ''"
        >
          <button
            type="button"
            role="menuitem"
            class="flex w-full items-center rounded-[6px] px-2.5 py-2 text-left outline-none transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            @click="onSelect(item.action)"
          >
            <span class="inline-flex items-center gap-2">
              <img
                :src="item.icon"
                alt=""
                class="size-4 shrink-0 object-contain"
              />
              <span
                class="whitespace-nowrap text-sm font-medium leading-5"
                :class="
                  item.tone === 'danger'
                    ? 'text-[#FF4405]'
                    : 'text-[#0C111D] dark:text-[#dbd8d3]'
                "
              >
                {{ item.label }}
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
  moreIcon: {
    type: String,
    required: true,
  },
  moreAriaLabel: {
    type: String,
    default: '',
  },
  role: {
    type: String,
    default: 'model',
  },
});

const emit = defineEmits(['action']);

const menuIcons = useCprSrcMap({
  viewOrder: 'order-more-file-search-02.svg',
  requestDecline: 'order-more-slash-circle-01.svg',
  blockUser: 'order-more-user-x-02.svg',
  report: 'order-more-annotation-alert.svg',
});

const menuAriaLabel = computed(() => props.moreAriaLabel || t('customRequest.orders.menu.more'));

const menuItems = computed(() => (
  props.role === 'fan'
    ? [
        {
          action: 'viewOrder',
          label: t('customRequest.orders.menu.viewOrder'),
          icon: menuIcons.value.viewOrder,
          tone: 'default',
        },
        {
          action: 'cancelOrder',
          label: t('customRequest.orders.menu.cancelOrder'),
          icon: menuIcons.value.requestDecline,
          tone: 'danger',
        },
        {
          action: 'report',
          label: t('customRequest.orders.menu.report'),
          icon: menuIcons.value.report,
          tone: 'danger',
        },
      ]
    : [
        {
          action: 'viewOrder',
          label: t('customRequest.orders.menu.viewOrder'),
          icon: menuIcons.value.viewOrder,
          tone: 'default',
        },
        {
          action: 'requestDecline',
          label: t('customRequest.orders.menu.requestDecline'),
          icon: menuIcons.value.requestDecline,
          tone: 'danger',
        },
        {
          action: 'blockUser',
          label: t('customRequest.orders.menu.blockUser'),
          icon: menuIcons.value.blockUser,
          tone: 'danger',
        },
      ]
));

const triggerRef = ref(null);
const dropdownRef = ref(null);
const menuOpen = ref(false);

/** Creator row menu matches the 284px order-type panel. Fan menu is the narrower 217px frame. */
const dropdownConfig = computed(() => ({
  trigger: 'click',
  align: 'right',
  positionMode: 'below',
  offset: 8,
  /** Anchor is ~24px wide — do not inherit or panel collapses to a thin strip */
  width: props.role === 'fan' ? 217 : 284,
  zIndexBase: 10100,
  closeOnOutsideClick: true,
  style: {
    class:
      'overflow-hidden rounded-[8px] bg-[rgba(255,255,255,0.9)] py-1 shadow-[0px_-2px_2px_rgba(0,0,0,0.1)] backdrop-blur-[12.5px] dark:bg-[rgba(24,26,27,0.9)]',
  },
}));

function onSelect(action) {
  emit('action', action);
  dropdownRef.value?.close?.();
}
</script>