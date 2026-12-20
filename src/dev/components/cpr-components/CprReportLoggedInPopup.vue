<template>
  <!-- Same overlay chrome BasePopup uses (bg-black/5 + blur), drawn outside the panel. -->
  <Teleport to="body">
    <div
      v-if="!inline && modelValue"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="onOverlayClick"
    />
  </Teleport>

  <BasePopup
    v-if="!inline"
    :model-value="modelValue"
    :popup-config="reportPopupConfig"
    @update:model-value="onPopupModelUpdate"
  >
    <div
      data-component="cpr-report-logged-in-popup"
      class="relative flex w-full flex-col gap-4 bg-black/70 p-3 md:w-[560px] md:max-w-[95vw] md:p-6"
    >
      <div class="flex w-full items-start gap-2.5">
        <h2 class="min-w-0 flex-1 text-2xl font-bold leading-6 tracking-[0.24px] text-[#F5F5F4]">
          {{ title || t('customRequest.copy.p535') }}
        </h2>
        <button
          data-action="close"
          data-popup-close
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
          @click="onClose"
        >
          <img :src="assets.close" alt="" class="size-6 object-contain" />
        </button>
      </div>

      <div class="flex w-full flex-col gap-1">
        <p class="text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0]">
          {{ loggedInLabel || t('customRequest.copy.p536') }}
        </p>
        <div class="flex w-full max-w-[288px] items-center gap-2">
          <div class="relative size-8 shrink-0">
            <img
              :src="avatarUrl"
              alt=""
              class="size-8 rounded-full object-cover shadow-[0px_0px_7.5px_-1.875px_rgba(0,0,0,0.25)]"
            />
            <img
              :src="assets.online"
              alt=""
              class="absolute bottom-0 right-[1.88px] size-[4.5px] object-contain"
            />
          </div>
          <div class="flex min-w-0 flex-1 items-center gap-1 text-xs leading-normal tracking-[-0.12px]">
            <span class="shrink-0 font-medium text-[#D7D3D0]">{{ handle || t('customRequest.copy.p537') }}</span>
            <span class="truncate font-normal text-[#5F6369]">{{ email || t('customRequest.copy.p538') }}</span>
          </div>
        </div>
      </div>

      <div class="flex w-full flex-col gap-4 pb-4">
        <div class="flex w-full flex-col">
          <DashboardTextInput
            v-model="username"
            show-label
            :label-text="usernameLabel || t('customRequest.copy.p539')"
            :label-class="reportLabelClass"
            :placeholder="usernamePlaceholder || t('customRequest.copy.p611')"
            :wrapper-class="reportInputWrapperClass"
            :input-class="reportInputClass"
          />
          <p class="pt-1 text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0] opacity-70">
            {{ usernameHint || t('customRequest.copy.p540') }}
          </p>
        </div>

        <div class="relative z-20 flex w-full flex-col gap-1">
          <label :class="reportLabelClass">{{ reasonLabel || t('customRequest.copy.p541') }}</label>
          <UnifiedSelect
            v-model="reportReason"
            :options="reasonOptions"
            variant="cprReport"
            name="cpr-report-reason"
            dropdown-max-height="max-h-60"
          />
        </div>

        <div class="flex w-full flex-col gap-1">
          <DashboardTextInput
            v-model="description"
            show-label
            :label-text="descriptionLabel || t('customRequest.copy.p542')"
            :label-class="reportLabelClass"
            type="textarea"
            text-area-rows="4"
            :placeholder="descriptionPlaceholder || t('customRequest.copy.p543')"
            :wrapper-class="reportTextareaWrapperClass"
            :input-class="reportInputClass"
          />
        </div>
      </div>

      <div class="group/send flex w-full items-end justify-end">
        <svg class="h-16 w-[25px] shrink-0" viewBox="0 0 25 64" aria-hidden="true">
          <path d="M25 0H0L25 64V0Z" :class="sendCapClass" />
        </svg>
        <DashboardPrimaryButton
          data-action="send"
          theme="cprReportSend"
          :text="sendText || t('customRequest.copy.p544')"
          :disabled="!canSend"
          custom-class="!min-w-0 !max-w-none !flex-1"
          :wrapper-overrides="btnWrappers"
          @click="emit('send', { username, reportReason, description })"
        />
        <svg class="h-16 w-[25px] shrink-0" viewBox="0 0 25 64" aria-hidden="true">
          <path d="M0 64L25 64L0 0L0 64Z" :class="sendCapClass" />
        </svg>
      </div>
    </div>
  </BasePopup>

  <div
    v-else
    data-component="cpr-report-logged-in-popup"
    class="flex w-full max-w-[560px] flex-col gap-4 bg-black/70 p-6"
  >
    <div class="flex w-full items-start gap-2.5">
      <h2 class="min-w-0 flex-1 text-2xl font-bold leading-6 tracking-[0.24px] text-[#F5F5F4]">
        {{ title || t('customRequest.copy.p535') }}
      </h2>
      <button
        data-action="close"
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
        @click="onClose"
      >
        <img :src="assets.close" alt="" class="size-6 object-contain" />
      </button>
    </div>

    <div class="flex w-full flex-col gap-1">
      <p class="text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0]">
        {{ loggedInLabel || t('customRequest.copy.p536') }}
      </p>
      <div class="flex w-full max-w-[288px] items-center gap-2">
        <div class="relative size-8 shrink-0">
          <img
            :src="avatarUrl"
            alt=""
            class="size-8 rounded-full object-cover shadow-[0px_0px_7.5px_-1.875px_rgba(0,0,0,0.25)]"
          />
          <img
            :src="assets.online"
            alt=""
            class="absolute bottom-0 right-[1.88px] size-[4.5px] object-contain"
          />
        </div>
        <div class="flex min-w-0 flex-1 items-center gap-1 text-xs leading-normal tracking-[-0.12px]">
          <span class="shrink-0 font-medium text-[#D7D3D0]">{{ handle || t('customRequest.copy.p537') }}</span>
          <span class="truncate font-normal text-[#5F6369]">{{ email || t('customRequest.copy.p538') }}</span>
        </div>
      </div>
    </div>

    <div class="flex w-full flex-col gap-4 pb-4">
      <div class="flex w-full flex-col">
        <DashboardTextInput
          v-model="username"
          show-label
          :label-text="usernameLabel || t('customRequest.copy.p539')"
          :label-class="reportLabelClass"
          :placeholder="usernamePlaceholder || t('customRequest.copy.p611')"
          :wrapper-class="reportInputWrapperClass"
          :input-class="reportInputClass"
        />
        <p class="pt-1 text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0] opacity-70">
          {{ usernameHint || t('customRequest.copy.p540') }}
        </p>
      </div>

      <div class="relative z-20 flex w-full flex-col gap-1">
        <label :class="reportLabelClass">{{ reasonLabel || t('customRequest.copy.p541') }}</label>
        <UnifiedSelect
          v-model="reportReason"
          :options="reasonOptions"
          variant="cpr-report-reason-inline"
          name="cpr-report-reason-inline"
          dropdown-max-height="max-h-60"
        />
      </div>

      <div class="flex w-full flex-col gap-1">
        <DashboardTextInput
          v-model="description"
          show-label
          :label-text="descriptionLabel || t('customRequest.copy.p542')"
          :label-class="reportLabelClass"
          type="textarea"
          text-area-rows="4"
          :placeholder="descriptionPlaceholder || t('customRequest.copy.p543')"
          :wrapper-class="reportTextareaWrapperClass"
          :input-class="reportInputClass"
        />
      </div>
    </div>

    <div class="group/send flex w-full items-end justify-end">
      <svg class="h-16 w-[25px] shrink-0" viewBox="0 0 25 64" aria-hidden="true">
        <path d="M25 0H0L25 64V0Z" :class="sendCapClass" />
      </svg>
      <DashboardPrimaryButton
        data-action="send"
        theme="cprReportSend"
        :text="sendText || t('customRequest.copy.p544')"
        :disabled="!canSend"
        custom-class="!min-w-0 !max-w-none !flex-1"
        :wrapper-overrides="btnWrappers"
        @click="emit('send', { username, reportReason, description })"
      />
      <svg class="h-16 w-[25px] shrink-0" viewBox="0 0 25 64" aria-hidden="true">
        <path d="M0 64L25 64L0 0L0 64Z" :class="sendCapClass" />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import breakpoints from '@/composables/breakpoints.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';
import { useCprSrcMap } from './cprAssets.js';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();
const isCompact = computed(() => breakpoints.state.mobile);

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  /** Gallery preview: render the card in place, without BasePopup. */
  inline: { type: Boolean, default: false },
  title: { type: String, default: '' },
  loggedInLabel: { type: String, default: '' },
  handle: { type: String, default: '' },
  email: { type: String, default: '' },
  avatarSrc: { type: String, default: '' },
  usernameLabel: { type: String, default: '' },
  usernamePlaceholder: { type: String, default: '' },
  usernameHint: { type: String, default: '' },
  reasonLabel: { type: String, default: '' },
  descriptionLabel: { type: String, default: '' },
  descriptionPlaceholder: { type: String, default: '' },
  sendText: { type: String, default: '' },
  closeAriaLabel: { type: String, default: '' },
});

const emit = defineEmits(['update:modelValue', 'close', 'send']);

const reportPopupConfig = computed(() => {
  // Below 768: report sheet rises from the bottom and sizes to the full form.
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
      scrollable: false,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 22000,
    });
  }

  return {
    actionType: 'popup',
    position: 'center',
    customEffect: 'instant',
    offset: '0px',
    speed: '0ms',
    effect: 'ease',
    shouldShowOverlay: false,
    forceZIndex: 22000,
    shouldCloseOnOutsideClick: false,
    shouldLockBodyScroll: true,
    shouldCloseOnEscape: true,
    width: '560px',
    height: { default: 'auto' },
    maxHeight: { default: '90vh' },
    scrollable: true,
    closeSpeed: '0ms',
    closeEffect: 'instant',
  };
});

const assets = useCprSrcMap({
  close: 'report-close.svg',
  online: 'report-online.svg',
  avatar: 'report-avatar-demo.png',
});

const avatarUrl = computed(() => props.avatarSrc || assets.value.avatar);

const reportLabelClass =
  'text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0]';

const reportInputWrapperClass =
  '!h-12 !min-h-10 !max-h-[250px] !items-start !rounded-none !rounded-t-[4px] !border-0 !border-b !border-[#44403C] !bg-black/50 !px-2.5 !py-3 !shadow-none';

const reportTextareaWrapperClass =
  '!h-auto !min-h-[8.8125rem] !max-h-[250px] !items-start !rounded-none !rounded-t-[4px] !border-0 !border-b !border-[#44403C] !bg-black/50 !px-2.5 !py-3 !shadow-none';

const reportInputClass =
  'w-full bg-transparent text-base font-normal leading-6 tracking-[0.16px] text-[#F5F5F4] placeholder:text-[#79716B] outline-none';

const username = ref('');
const description = ref('');
const reportReason = ref('fraud');

const reasonOptions = [
  { value: 'fraud', label: t('customRequest.copy.p545') },
  { value: 'harassment', label: t('customRequest.copy.p546') },
  { value: 'spam', label: t('customRequest.copy.p547') },
  { value: 'other', label: t('customRequest.copy.p548') },
];

const canSend = computed(
  () =>
    username.value.trim().length > 0 &&
    !!reportReason.value &&
    description.value.trim().length > 0,
);

const sendCapClass = computed(() =>
  canSend.value
    ? 'fill-[#07F468]'
    : 'fill-white/20',
);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

function onPopupModelUpdate(open) {
  emit('update:modelValue', open);
  if (!open) emit('close');
}

function onOverlayClick() {
  emit('update:modelValue', false);
  emit('close');
}

function onClose() {
  emit('update:modelValue', false);
  emit('close');
}
</script>
