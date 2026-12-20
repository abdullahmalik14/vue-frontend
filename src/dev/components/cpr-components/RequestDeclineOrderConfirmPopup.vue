<template>
  <!-- Decline / cancel order confirm (Figma 14:199669, 14:177214) -->
  <Teleport to="body">
    <div
      v-if="!inline && modelValue"
      class="fixed inset-0 z-[21999] cursor-pointer backdrop-blur-[7.5px]"
      :class="isCompact ? 'bg-white/60' : 'bg-black/5'"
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
  <div data-component="request-decline-order-confirm-popup"
    class="flex w-full flex-col bg-[rgba(255,255,255,0.9)] backdrop-blur-[50px] dark:bg-[#181a1b]/90"
    :class="isCompact ? 'gap-2 rounded-t-[10px] p-2' : 'gap-6 rounded-[5px] p-4'"
  >
    <p
      class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
    >
      {{ title || t('customRequest.copy.p606') }}
    </p>

    <div
      class="flex items-center"
      :class="isCompact ? 'w-full justify-between gap-2' : 'gap-2'"
    >
      <DashboardPrimaryButton data-action="cancel"
        theme="cprWaitPopupCancel"
        :text="cancelText || t('customRequest.copy.p115')"
        :custom-class="isCompact ? 'min-w-0 w-full flex-1' : ''"
        :wrapper-overrides="isCompact ? compactBtnWrappers : btnWrappers"
        @click="onCancel"
      />
      <DashboardPrimaryButton data-action="confirm"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p131')"
        :custom-class="isCompact ? 'min-w-0 w-full flex-1' : ''"
        :wrapper-overrides="isCompact ? compactBtnWrappers : btnWrappers"
        @click="onConfirm"
      />
    </div>
  </div>
  </BasePopup>

  <div
    v-else
    data-component="request-decline-order-confirm-popup"
    class="flex w-full max-w-[416px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <p class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]">
      {{ title || t('customRequest.copy.p606') }}
    </p>
    <div class="flex items-center gap-2">
      <DashboardPrimaryButton
        data-action="cancel"
        theme="cprWaitPopupCancel"
        :text="cancelText || t('customRequest.copy.p115')"
        :wrapper-overrides="btnWrappers"
        @click="onCancel"
      />
      <DashboardPrimaryButton
        data-action="confirm"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p131')"
        :wrapper-overrides="btnWrappers"
        @click="onConfirm"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import breakpoints from '@/composables/breakpoints.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';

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
  cancelText: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue', 'cancel', 'confirm']);

const popupConfig = computed(() => {
  // Below 768 (Figma 14:164995): confirm sheet rises from the bottom.
  if (isCompact.value) {
    return createDashboardSidebarSlideInConfig({
      from: 'bottom',
      offset: '0px',
      width: '100%',
      height: 'auto',
      maxHeight: '90vh',
      shouldShowOverlay: false,
      shouldCloseOnOutsideClick: true,
      shouldCloseOnEscape: true,
      shouldLockBodyScroll: true,
      scrollable: false,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 22000,
      customClass: 'rounded-t-[10px] bg-[rgba(255,255,255,0.9)] backdrop-blur-[50px] dark:bg-[#181a1b]/90',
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
    width: { default: '416px' },
    height: { default: 'auto' },
  };
});

function onCancel() {
  emit('cancel');
  emit('update:modelValue', false);
}

function onConfirm() {
  emit('confirm');
  emit('update:modelValue', false);
}

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const compactBtnWrappers = [
  { target: 'wrapper1', addClass: 'min-w-0 flex-1' },
  { target: 'wrapper2', addClass: 'h-full w-full' },
];
</script>