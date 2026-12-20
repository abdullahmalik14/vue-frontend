<template>
  <!-- Block @user from options (Figma 14:199612) -->
  <Teleport to="body">
    <div
      v-if="!inline && modelValue"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="emit('update:modelValue', false)"
    />
  </Teleport>

  <BasePopup
    v-if="!inline"
    :model-value="modelValue"
    :popup-config="popupConfig"
    @update:model-value="emit('update:modelValue', $event)"
  >
  <div data-component="block-user-from-popup"
    class="flex w-full flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
    :class="isCompact ? 'rounded-b-none rounded-t-[10px]' : ''"
  >
    <div class="flex w-full items-start justify-between gap-2">
      <p
        class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title || t('customRequest.copy.p033') }}
      </p>
      <button data-action="close"
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
        @click="onClose"
      >
        <img :src="assets.close" alt="" class="size-6 object-contain" />
      </button>
    </div>

    <div class="flex w-full flex-col gap-4">
      <button
        type="button"
        class="flex w-full min-w-0 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        @click="onSelectAllClick"
      >
        <span
          class="relative inline-flex shrink-0 items-center justify-center"
          aria-hidden="true"
        >
          <span
            class="relative box-border flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-solid"
            :class="selectAllBoxClass"
          >
            <img
              v-if="selectAllIndeterminate"
              :src="assets.minus"
              alt=""
              class="size-2.5 object-contain"
            />
            <svg
              v-else-if="selectAllChecked"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              class="size-2.5"
            >
              <path
                d="M3.5 8.25L6.75 11.5L12.5 4.5"
                stroke="#07F468"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </span>
        <span
          class="min-w-0 text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]"
        >
          {{ t('customRequest.copy.p032') }}
        </span>
      </button>

      <CheckboxGroup
        v-for="option in blockOptions"
        :key="option.id"
        v-model="selection[option.id]"
        theme="cprBlockUserFrom"
        :label="option.label"
        label-class="text-sm font-normal leading-5 text-[#0C111D] dark:text-[#dbd8d3]"
        wrapper-class="flex w-full items-center gap-2"
        custom-check-mark
        tick-stroke="#07F468"
      />
    </div>

    <DashboardPrimaryButton data-action="save"
      theme="cprBlockUserFromSave"
      :text="t('customRequest.copy.p029')"
      :left-icon="hasSelection ? assets.saveCheck : assets.saveCheckDisabled"
      :disabled="!hasSelection"
      custom-class="!w-full !min-w-0 !max-w-none"
      :wrapper-overrides="btnWrappers"
      @click="onSave"
    />
  </div>
  </BasePopup>
</template>

<script setup>
import { computed, reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import breakpoints from '@/composables/breakpoints.js';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import { useCprSrcMap } from './cprAssets.js';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();
const isCompact = computed(() => breakpoints.state.mobile);

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  /** Gallery preview: render the card in place, without BasePopup. */
  inline: { type: Boolean, default: false },
  title: {
    type: String,
    default: '',
  },
  closeAriaLabel: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue', 'close', 'save']);

const popupConfig = computed(() => {
  // Below 768: block sheet rises from the bottom at full width.
  if (isCompact.value) {
    return createDashboardSidebarSlideInConfig({
      from: 'bottom',
      offset: '0px',
      width: '100%',
      height: 'auto',
      maxHeight: '100%',
      shouldShowOverlay: false,
      shouldCloseOnOutsideClick: false,
      shouldCloseOnEscape: true,
      shouldLockBodyScroll: true,
      scrollable: true,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 22000,
    });
  }

  return {
    actionType: 'popup',
    position: 'center',
    customEffect: 'instant',
    speed: '0ms',
    closeSpeed: '0ms',
    closeEffect: 'instant',
    shouldShowOverlay: false,
    forceZIndex: 22000,
    shouldCloseOnOutsideClick: false,
    shouldCloseOnEscape: true,
    shouldLockBodyScroll: true,
    scrollable: false,
    width: '512px',
    height: { default: 'auto' },
  };
});

function onClose() {
  emit('close');
  emit('update:modelValue', false);
}

function onSave() {
  emit('save', { ...selection });
  emit('update:modelValue', false);
}

const assets = useCprSrcMap({
  close: 'block-from-close-x.svg',
  minus: 'block-from-minus.svg',
  saveCheck: 'check-circle-broken.svg',
  saveCheckDisabled: 'block-from-save-check-disabled.svg',
});

const blockOptions = [
  { id: 'follow', label: t('customRequest.copy.p034') },
  { id: 'viewProfile', label: t('customRequest.copy.p035') },
  { id: 'purchase', label: t('customRequest.copy.p036') },
  { id: 'community', label: t('customRequest.copy.p037') },
  { id: 'messages', label: t('customRequest.copy.p038') },
  { id: 'livestream', label: t('customRequest.copy.p039') },
];

const selection = reactive(
  Object.fromEntries(blockOptions.map((o) => [o.id, false])),
);

const hasSelection = computed(() =>
  blockOptions.some((o) => selection[o.id]),
);

const selectAllChecked = computed(() =>
  blockOptions.every((o) => selection[o.id]),
);

const selectAllIndeterminate = computed(
  () => hasSelection.value && !selectAllChecked.value,
);

const selectAllBoxClass = computed(() => {
  if (selectAllChecked.value || selectAllIndeterminate.value) {
    return 'border-black bg-black';
  }
  return 'border-[#D0D5DD] bg-[#D0D5DD]';
});

function onSelectAllClick() {
  const next = !selectAllChecked.value;
  blockOptions.forEach((o) => {
    selection[o.id] = next;
  });
}

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>