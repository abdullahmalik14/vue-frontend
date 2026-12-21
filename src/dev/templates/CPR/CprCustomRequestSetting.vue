<template>
  <!-- Below 768: list step is a bottom drawer (Figma 14:163892 / 14:163915) -->
  <BasePopup
    v-if="compact && !isEditForm"
    :model-value="true"
    :popup-config="settingDrawerConfig"
    @update:model-value="onSettingDrawerVisibility"
  >
    <section
      data-component="cpr-custom-request-setting"
      class="inline-flex w-full flex-col items-start justify-start self-stretch overflow-hidden pb-4 pt-1"
    >
      <div class="inline-flex items-center justify-center gap-2.5 self-stretch p-2">
        <h1 class="flex-1 text-center text-sm font-semibold leading-5 text-[#667085] dark:text-[#9e9589]">
          {{ t('customRequest.orders.header.setting') }}
        </h1>
      </div>

      <div class="flex flex-col items-start justify-start gap-4 self-stretch pt-2">
        <div class="flex w-full flex-col items-start justify-start gap-6">
          <div class="flex flex-col items-start justify-start gap-1.5 self-stretch px-2">
            <div class="inline-flex w-full items-start justify-start gap-2">
              <div class="inline-flex h-5 w-9 flex-col items-center justify-center">
                <CheckboxSwitch
                  id="cpr-fan-custom-request-form-drawer"
                  :model-value="engine.state.allowFanCustomRequestForm"
                  theme="cprSettingToggle"
                  label=""
                  @update:model-value="engine.setState('allowFanCustomRequestForm', $event)"
                />
              </div>
              <div class="inline-flex flex-1 flex-col items-start justify-center gap-1">
                <p class="self-stretch text-sm font-medium leading-5 text-[#101828] dark:text-[#dbd8d3]">
                  {{ t('customRequest.copy.p364') }}
                </p>
              </div>
            </div>
            <p class="self-stretch text-xs font-normal leading-4 text-[#101828] dark:text-[#bdb8af]">
              {{ t('customRequest.copy.p365') }}
            </p>
          </div>

          <div class="flex flex-col items-start justify-start gap-4 self-stretch">
            <div class="inline-flex items-center justify-center gap-2.5 self-stretch px-2">
              <p class="w-full text-sm font-bold leading-5 text-[#667085] dark:text-[#9e9589]">
                {{ t('customRequest.copy.p366') }}
              </p>
            </div>

            <div class="inline-flex items-center justify-between self-stretch pr-2">
              <div class="flex items-center justify-start gap-2">
                <div class="flex size-12 items-center justify-center bg-[#FFEDD5] p-2.5">
                  <img :src="icons.kinks" alt="" class="size-9 object-contain" />
                </div>
                <p class="text-base font-semibold leading-6 text-[#101828] dark:text-[#dbd8d3]">
                  {{ t('customRequest.copy.p288') }}
                </p>
              </div>
              <button
                data-action="edit"
                type="button"
                class="inline-flex items-center justify-start gap-1 border-0 bg-transparent p-0"
                @click="openForm('kinks')"
              >
                <img :src="icons.edit" alt="" class="size-4 object-contain" />
                <span class="text-xs font-medium leading-4 text-[#334155] dark:text-[#b1aaa0]">
                  {{ t('customRequest.copy.p444') }}
                </span>
              </button>
            </div>

            <div class="inline-flex items-center justify-between self-stretch pr-2">
              <div class="flex items-center justify-start gap-2">
                <div class="flex size-12 items-center justify-center bg-[rgba(204,251,241,0.9)] p-2.5">
                  <img :src="icons.clips" alt="" class="size-9 object-contain" :class="CPR_FLOW_FIELD_ICON_CLASS.clips" />
                </div>
                <p class="text-base font-semibold leading-6 text-[#101828] dark:text-[#dbd8d3]">
                  {{ t('customRequest.copy.p289') }}
                </p>
              </div>
              <button
                data-action="edit"
                type="button"
                class="inline-flex items-center justify-start gap-1 border-0 bg-transparent p-0"
                @click="openForm('clips')"
              >
                <img :src="icons.edit" alt="" class="size-4 object-contain" />
                <span class="text-xs font-medium leading-4 text-[#334155] dark:text-[#b1aaa0]">
                  {{ t('customRequest.copy.p444') }}
                </span>
              </button>
            </div>
          </div>

          <div class="flex flex-col items-end justify-end gap-4 self-stretch px-2">
            <button
              data-action="open-blocked-users"
              type="button"
              class="inline-flex min-w-14 items-center justify-center gap-2 border-0 bg-transparent px-2 py-1"
              @click="emit('blocked-users')"
            >
              <img :src="icons.blocked" alt="" class="size-4 object-contain" />
              <span class="inline-flex items-center gap-0.5">
                <span class="text-center text-xs font-semibold capitalize leading-4 tracking-tight text-[#EA580C]">
                  {{ t('customRequest.orders.header.blockedUsers') }}
                </span>
                <span class="text-center text-[9px] font-normal capitalize leading-[8px] tracking-tight text-[#EA580C]">9</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </BasePopup>

  <section
    v-else
    data-component="cpr-custom-request-setting"
    class="flex min-w-0 flex-col gap-6"
  
  >
    <template v-if="engine.step === CPR_SETTING_STEP.list">
      <button
        type="button"
        class="inline-flex w-fit items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-[#667085] outline-none dark:text-[#9e9589]"
        @click="emit('close')"
      >
        <img :src="icons.back" alt="" class="size-4 object-contain" />
        {{ t('customRequest.orders.setting.back') }}
      </button>

      <h1 class="text-[30px] font-medium leading-[38px] text-[#475467] dark:text-[#b1aaa0]">
        {{ t('customRequest.orders.header.setting') }}
      </h1>

      <CprCustomRequestSettingPanel layout="row">
        <CheckboxSwitch
          id="cpr-fan-custom-request-form"
          :model-value="engine.state.allowFanCustomRequestForm"
          theme="cprSettingToggle"
          label=""
          @update:model-value="engine.setState('allowFanCustomRequestForm', $event)"
        />
        <div class="flex min-w-0 flex-col gap-2">
          <p class="text-xl font-semibold leading-[30px] text-[#0C111D] dark:text-[#dbd8d3]">
            {{ t('customRequest.copy.p364') }}
          </p>
          <p class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p365') }}
          </p>
        </div>
      </CprCustomRequestSettingPanel>

      <CprCustomRequestSettingPanel layout="stack">
        <p class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]">
          {{ t('customRequest.copy.p366') }}
        </p>
        <CprCustomRequestFormRow
          :title="t('customRequest.copy.p288')"
          :icon="icons.kinks"
          thumbnail-class="bg-[#FEE8D6]"
          @edit="openForm('kinks')"
        />
        <CprCustomRequestFormRow
          :title="t('customRequest.copy.p289')"
          :icon="icons.clips"
          thumbnail-class="bg-[rgba(197,255,241,0.9)]"
          :icon-class="CPR_FLOW_FIELD_ICON_CLASS.clips"
          @edit="openForm('clips')"
        />
      </CprCustomRequestSettingPanel>
    </template>

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-4 py-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-medium text-[#667085] outline-none dark:text-[#9e9589]"
          @click="engine.goToStep(CPR_SETTING_STEP.list)"
        >
          <img :src="icons.back" alt="" class="size-4 object-contain" />
          {{ t('customRequest.orders.setting.back') }}
        </button>
        <div class="flex items-center gap-[26px]">
          <DashboardPrimaryButton
            theme="cprFormEditCancel"
            :text="t('customRequest.copy.p304')"
            :disabled="!formHasValue"
            :wrapper-overrides="btnWrappers"
            @click="engine.goToStep(CPR_SETTING_STEP.list)"
          />
          <DashboardPrimaryButton
            theme="cprFormEditSave"
            :text="t('customRequest.copy.p029')"
            :disabled="!canSave"
            :wrapper-overrides="btnWrappers"
            @click="onSave"
          />
        </div>
      </div>

      <div
        class="flex w-full flex-col items-start gap-8"
        :class="compact ? '' : 'lg:flex-row'"
      >
        <div class="flex min-w-0 w-full flex-1 flex-col gap-6">
          <p class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]">
            {{ editTitle }}
          </p>

          <QuillEditor
            :key="formKey"
            :model-value="activeForm.description"
            :placeholder="t('customRequest.copy.p291')"
            @update:model-value="engine.setState(`${formKey}.description`, $event)"
          />
          <p
            v-if="engine.step === CPR_SETTING_STEP.editClipsError"
            class="text-sm font-normal leading-5 text-[#F04438]"
          >
            {{ t('customRequest.orders.setting.descriptionError') }}
          </p>

          <div class="flex w-full flex-col gap-2">
            <p class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]">
              {{ t('customRequest.copy.p368') }}
            </p>
            <p class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
              {{ t('customRequest.copy.p369') }}
            </p>
          </div>

          <CprCustomRequestFormBlockPanel>
            <p class="w-full text-2xl font-semibold leading-8 text-[#344054] dark:text-[#bdb8af]">
              {{ t('customRequest.copy.p370') }}
            </p>
            <CprCustomRequestDeliveryPriceRow
              v-for="week in deliveryWeeks"
              :key="week.key"
              :model-value="activeForm.delivery[week.key]"
              :label="t(week.labelKey)"
              currency-prefix="USD$"
              :error="priceErrorMessage(activeForm.delivery[week.key])"
              @update:model-value="engine.setState(`${formKey}.delivery.${week.key}`, $event)"
            />
            <CprCustomRequestOptionRow
              v-for="option in activeForm.deliveryExtras"
              :key="option.id"
              :name="option.name"
              :price="option.price"
              currency-prefix="USD$"
              show-remove
              :name-error="nameErrorMessage(option.name)"
              :price-error="priceErrorMessage(option.price)"
              @update:name="updateListItem('deliveryExtras', option.id, 'name', $event)"
              @update:price="updateListItem('deliveryExtras', option.id, 'price', $event)"
              @remove="removeListItem('deliveryExtras', option.id)"
            />
            <template #footer>
              <DashboardPrimaryButton
                theme="cprSettingsAddLink"
                :text="t('customRequest.copy.p300')"
                :wrapper-overrides="btnWrappers"
                @click="addDeliveryExtra"
              >
                <template #leftIcon>
                  <CprAddLinkIcon />
                </template>
              </DashboardPrimaryButton>
            </template>
          </CprCustomRequestFormBlockPanel>

          <CprCustomRequestFormBlockPanel v-if="formKey === 'clips'">
            <p class="w-full text-2xl font-semibold leading-8 text-[#344054] dark:text-[#bdb8af]">
              {{ t('customRequest.copy.p437') }}
            </p>
            <CprCustomRequestDeliveryPriceRow
              v-for="length in videoLengths"
              :key="length.key"
              :model-value="activeForm.videoLength[length.key]"
              :label="t(length.labelKey)"
              currency-prefix="USD$"
              :error="priceErrorMessage(activeForm.videoLength[length.key])"
              @update:model-value="engine.setState(`clips.videoLength.${length.key}`, $event)"
            />
            <CprCustomRequestOptionRow
              v-for="option in activeForm.videoLengthExtras"
              :key="option.id"
              :name="option.name"
              :price="option.price"
              currency-prefix="USD$"
              show-remove
              :name-error="nameErrorMessage(option.name)"
              :price-error="priceErrorMessage(option.price)"
              @update:name="updateListItem('videoLengthExtras', option.id, 'name', $event)"
              @update:price="updateListItem('videoLengthExtras', option.id, 'price', $event)"
              @remove="removeListItem('videoLengthExtras', option.id)"
            />
            <template #footer>
              <DashboardPrimaryButton
                theme="cprSettingsAddLink"
                :text="t('customRequest.copy.p300')"
                :wrapper-overrides="btnWrappers"
                @click="addVideoLengthExtra"
              >
                <template #leftIcon>
                  <CprAddLinkIcon />
                </template>
              </DashboardPrimaryButton>
            </template>
          </CprCustomRequestFormBlockPanel>

          <div class="flex w-full flex-col gap-2">
            <p class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]">
              {{ t('customRequest.copy.p371') }}
            </p>
            <p class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
              {{ t('customRequest.copy.p372') }}
            </p>
          </div>

          <CprCustomRequestFormBlockPanel>
            <CprCustomRequestOptionRow
              v-for="option in activeForm.options"
              :key="option.id"
              :name="option.name"
              :price="option.price"
              currency-prefix="USD$"
              show-remove
              :name-error="nameErrorMessage(option.name)"
              :price-error="priceErrorMessage(option.price)"
              @update:name="updateListItem('options', option.id, 'name', $event)"
              @update:price="updateListItem('options', option.id, 'price', $event)"
              @remove="removeListItem('options', option.id)"
            />
            <template #footer>
              <DashboardPrimaryButton
                theme="cprSettingsAddLink"
                :text="t('customRequest.copy.p303')"
                :wrapper-overrides="btnWrappers"
                @click="addOption"
              >
                <template #leftIcon>
                  <CprAddLinkIcon />
                </template>
              </DashboardPrimaryButton>
            </template>
          </CprCustomRequestFormBlockPanel>

          <div class="flex w-full items-center justify-end gap-[26px]">
            <DashboardPrimaryButton
              theme="cprFormEditCancel"
              :text="t('customRequest.copy.p304')"
              :disabled="!formHasValue"
              :wrapper-overrides="btnWrappers"
              @click="engine.goToStep(CPR_SETTING_STEP.list)"
            />
            <DashboardPrimaryButton
              theme="cprFormEditSave"
              :text="t('customRequest.copy.p029')"
              :disabled="!canSave"
              :wrapper-overrides="btnWrappers"
              @click="onSave"
            />
          </div>
        </div>

        <!-- ≥lg: inline preview beside the form. Below lg the Preview tab opens the popup. -->
        <CprCustomRequestFormPreview
          v-if="isPreviewInline && !compact"
          class="w-full shrink-0 lg:sticky lg:top-6 lg:w-[531px]"
          v-bind="previewBind"
          @update:flow="onPreviewFlow"
        />
      </div>

      <!-- Closed (&lt;lg): green Preview tab peeks from screen right (SubscriptionTiers pattern) -->
      <Teleport to="body">
        <div
          v-if="isEditForm && !isPreviewInline && !isPreviewPopupOpen"
          class="cpr-setting-preview-tab fixed top-[50vh] right-[-2.0625rem] z-[10110] -translate-y-1/2 lg:hidden"
          @mousedown.stop
          @click.stop
        >
          <DashboardPrimaryButton
            :text="t('plan.page.preview')"
            variant="none"
            :wrapper-overrides="previewTabWrappers"
            :custom-class="previewTabBtnClosed"
            :text-class="previewTabTextClosed"
            :left-icon="icons.eye"
            :left-icon-class="previewTabIconClosed"
            @click.stop="togglePreviewPopup"
          />
        </div>
      </Teleport>

      <!--
        Open (Figma 14:198127):
        right-full + origin-right + -rotate-90 = tab chipka outside card (not on top, zero gap)
        open: black + green → hover reverse (bg/text/icon)
      -->
      <BasePopup
        :model-value="isPreviewPopupOpen"
        :popup-config="previewPopupConfig"
        @update:model-value="isPreviewPopupOpen = $event"
      >
        <div class="relative flex h-full min-h-0 w-full flex-col overflow-visible bg-[rgba(34,34,34,0.9)]">
          <div
            class="cpr-setting-preview-tab absolute top-1/2 right-full z-[2] w-max origin-right -translate-y-1/2 -rotate-90 max-md:left-0 max-md:right-auto max-md:origin-top-left"
            @mousedown.stop
            @click.stop
          >
            <DashboardPrimaryButton
              :text="t('plan.page.preview')"
              variant="none"
              :wrapper-overrides="previewTabWrappers"
              :custom-class="previewTabBtnOpen"
              :text-class="previewTabTextOpen"
              :left-icon="icons.closePreview"
              :left-icon-class="previewTabIconOpen"
              @click.stop="togglePreviewPopup"
            />
          </div>
          <CprCustomRequestFormPreview
            fill-height
            class="h-full min-h-0 w-full !max-w-none overflow-hidden"
            v-bind="previewBind"
            @update:flow="onPreviewFlow"
          />
        </div>
      </BasePopup>
    </template>
  </section>
</template>

<script setup>
import { computed, defineComponent, h, onMounted, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import CheckboxSwitch from '@/components/forms/checkboxes/CheckboxSwitch.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import QuillEditor from '@/components/forms/inputs/QuillEditor.vue';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import CprCustomRequestSettingPanel from '@/dev/components/cpr-components/CprCustomRequestSettingPanel.vue';
import CprCustomRequestFormRow from '@/dev/components/cpr-components/CprCustomRequestFormRow.vue';
import CprCustomRequestFormBlockPanel from '@/dev/components/cpr-components/CprCustomRequestFormBlockPanel.vue';
import CprCustomRequestDeliveryPriceRow from '@/dev/components/cpr-components/CprCustomRequestDeliveryPriceRow.vue';
import CprCustomRequestOptionRow from '@/dev/components/cpr-components/CprCustomRequestOptionRow.vue';
import CprCustomRequestFormPreview from '@/dev/components/cpr-components/CprCustomRequestFormPreview.vue';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import { CPR_FLOW_FIELD_ICON_CLASS } from '@/dev/components/cpr-components/cprFlowTheme.js';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';
import {
  CPR_SETTING_STEP,
  createCustomRequestSettingEngine,
} from '@/dev/utils/customRequest/customRequestSetting.flow.js';

const props = defineProps({
  /** Below 768: list opens as a bottom drawer; edit takes the full page width. */
  compact: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['close', 'step-change', 'blocked-users']);
const { t } = useI18n();

const engine = createCustomRequestSettingEngine();

const icons = useCprSrcMap({
  back: 'chevron-left.svg',
  kinks: 'kinks-form-triangle.svg',
  clips: 'film-02.svg',
  eye: 'eye.svg',
  closePreview: 'x-close.svg',
  close: 'x-close.svg',
  edit: 'edit-02.svg',
  blocked: 'order-more-user-x-02.svg',
});

const settingDrawerConfig = createDashboardSidebarSlideInConfig({
  from: 'bottom',
  offset: '0px',
  width: '100%',
  height: 'auto',
  maxHeight: '90vh',
  shouldShowOverlay: true,
  shouldCloseOnOutsideClick: true,
  shouldCloseOnEscape: true,
  shouldLockBodyScroll: true,
  scrollable: true,
  speed: '300ms',
  closeSpeed: '300ms',
  forceZIndex: 12000,
  customClass: 'rounded-t-[10px] bg-[rgba(255,255,255,0.9)] shadow-[0_0_12px_0_rgba(0,0,0,0.10)] backdrop-blur-[50px] dark:bg-[#181a1b]/90',
});

function onSettingDrawerVisibility(open) {
  if (!open) emit('close');
}

/** ≥lg (1010) inline preview; below lg Preview tab + BasePopup drawer */
const isPreviewInline = ref(
  typeof window !== 'undefined' ? window.innerWidth >= 1010 : false,
);
const isPreviewPopupOpen = ref(false);

function checkPreviewBreakpoint() {
  if (typeof window === 'undefined') return;
  isPreviewInline.value = window.innerWidth >= 1010;
  if (isPreviewInline.value) isPreviewPopupOpen.value = false;
}

function togglePreviewPopup() {
  isPreviewPopupOpen.value = !isPreviewPopupOpen.value;
}

const previewPopupConfig = createDashboardSidebarSlideInConfig({
  from: 'right',
  offset: '0px',
  width: { default: '531px', '<768': '100%' },
  height: '100%',
  shouldShowOverlay: true,
  shouldLockBodyScroll: false,
  shouldCloseOnOutsideClick: false,
  // overflow visible — open tab sits outside left edge (chipka)
  scrollable: false,
  speed: '0ms',
  closeSpeed: '0ms',
  closeEffect: 'instant',
  forceZIndex: 10100,
  verticalAlign: 'stretch',
  containerClass: 'min-h-full overflow-visible',
});

const previewTabWrappers = [
  { target: 'wrapper1', removeClass: true },
  { target: 'wrapper2', removeClass: true },
];

const previewTabShell = 'flex items-center gap-2 px-2 py-1 rounded-md border-none outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none hover:border-none shadow-[0px_1px_2px_0px_#1018280F,0px_1px_3px_0px_#1018281A] transition-colors duration-300 ease-out cursor-pointer group/cpr-preview';

/** Closed CTA — green bg / black text+icon; -rotate-90 on button (visible peek from right) */
const previewTabBtnClosed = `${previewTabShell} -rotate-90 bg-[#07F468] hover:!bg-[#0C111D]`;
const previewTabTextClosed = 'text-sm transition-colors duration-300 text-[#0C111D] group-hover/cpr-preview:text-[#07F468]';
const previewTabIconClosed = 'h-4 w-4 shrink-0 rotate-90 brightness-0 transition-[filter] duration-300 group-hover/cpr-preview:[filter:brightness(0)_saturate(100%)_invert(79%)_sepia(53%)_saturate(4738%)_hue-rotate(93deg)_brightness(109%)_contrast(95%)]';

/** Open Figma — black bg / green text+icon → hover reverse (icon too) */
const previewTabBtnOpen = `${previewTabShell} bg-[#0C111D] hover:!bg-[#07F468]`;
const previewTabTextOpen = 'text-sm transition-colors duration-300 text-[#07F468] group-hover/cpr-preview:text-[#0C111D]';
const previewTabIconOpen = 'h-4 w-4 shrink-0 transition-[filter] duration-300 [filter:brightness(0)_saturate(100%)_invert(79%)_sepia(53%)_saturate(4738%)_hue-rotate(93deg)_brightness(109%)_contrast(95%)] group-hover/cpr-preview:[filter:brightness(0)]';

const isEditForm = computed(() => engine.step !== CPR_SETTING_STEP.list);

watch(isEditForm, (open) => {
  if (!open) isPreviewPopupOpen.value = false;
});

watch(
  () => engine.step,
  (step) => emit('step-change', step),
  { immediate: true },
);

onUnmounted(() => {
  window.removeEventListener('resize', checkPreviewBreakpoint);
});

const CprAddLinkIcon = defineComponent({
  name: 'CprAddLinkIcon',
  setup() {
    return () => h('svg', {
      class: 'block size-4 shrink-0 self-center text-current',
      viewBox: '0 0 16 16',
      fill: 'none',
      'aria-hidden': 'true',
    }, [
      h('path', {
        d: 'M8 5.33333V10.6667M5.33333 8H10.6667M5.2 14H10.8C11.9201 14 12.4802 14 12.908 13.782C13.2843 13.5903 13.5903 13.2843 13.782 12.908C14 12.4802 14 11.9201 14 10.8V5.2C14 4.0799 14 3.51984 13.782 3.09202C13.5903 2.71569 13.2843 2.40973 12.908 2.21799C12.4802 2 11.9201 2 10.8 2H5.2C4.0799 2 3.51984 2 3.09202 2.21799C2.71569 2.40973 2.40973 2.71569 2.21799 3.09202C2 3.51984 2 4.0799 2 5.2V10.8C2 11.9201 2 12.4802 2.21799 12.908C2.40973 13.2843 2.71569 13.5903 3.09202 13.782C3.51984 14 4.0799 14 5.2 14Z',
        stroke: 'currentColor',
        'stroke-width': '1.25',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    ]);
  },
});

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const deliveryWeeks = [
  { key: 'week1', labelKey: 'customRequest.copy.p293' },
  { key: 'week2', labelKey: 'customRequest.copy.p295' },
  { key: 'week3', labelKey: 'customRequest.copy.p297' },
  { key: 'week4', labelKey: 'customRequest.copy.p299' },
];

const videoLengths = [
  { key: 'min5', labelKey: 'customRequest.copy.p389' },
  { key: 'min10', labelKey: 'customRequest.orders.setting.minutes10' },
  { key: 'min30', labelKey: 'customRequest.orders.setting.minutes30' },
  { key: 'min60', labelKey: 'customRequest.orders.setting.minutes60' },
];

const formKey = computed(() => (
  engine.step === CPR_SETTING_STEP.editKinks ? 'kinks' : 'clips'
));

const activeForm = computed(() => engine.state[formKey.value]);

const PRICE_MAX = 1000;

function priceErrorMessage(value) {
  const raw = String(value ?? '').trim();
  const amount = Number(raw);
  if (!raw || !Number.isFinite(amount) || amount < 0 || amount > PRICE_MAX) {
    return t('customRequest.orders.setting.priceRange');
  }
  return '';
}

const fieldsReady = ref(false);

function nameErrorMessage(value) {
  if (!fieldsReady.value) return '';
  return String(value ?? '').trim() ? '' : t('customRequest.orders.setting.fieldRequired');
}

const formHasValue = computed(() => {
  const form = activeForm.value;
  if (!form) return false;
  if (plainText(form.description)) return true;
  if (Object.values(form.delivery || {}).some((value) => String(value ?? '').trim())) return true;
  if (Object.values(form.videoLength || {}).some((value) => String(value ?? '').trim())) return true;
  const rows = [
    ...(form.options || []),
    ...(form.deliveryExtras || []),
    ...(form.videoLengthExtras || []),
  ];
  return rows.some((row) => String(row.name || '').trim() || String(row.price || '').trim());
});

const hasFieldErrors = computed(() => {
  const form = activeForm.value;
  if (!form) return false;
  if (Object.values(form.delivery || {}).some((value) => priceErrorMessage(value))) return true;
  if (formKey.value === 'clips' && Object.values(form.videoLength || {}).some((value) => priceErrorMessage(value))) {
    return true;
  }
  const rows = [
    ...(form.options || []),
    ...(form.deliveryExtras || []),
    ...(form.videoLengthExtras || []),
  ];
  return rows.some((row) => nameErrorMessage(row.name) || priceErrorMessage(row.price));
});

const canSave = computed(() => formHasValue.value && !hasFieldErrors.value);

const editTitle = computed(() => (
  engine.step === CPR_SETTING_STEP.editKinks
    ? t('customRequest.copy.p367')
    : t('customRequest.orders.setting.editClips')
));

const previewFlow = computed(() => (
  engine.step === CPR_SETTING_STEP.editKinks ? 'kinks' : 'clips'
));

const previewIntro = computed(() => (
  previewFlow.value === 'kinks'
    ? t('customRequest.copy.p405')
    : t('customRequest.copy.p406')
));

const previewDeliveryOptions = computed(() => [
  {
    value: '4w-free',
    label: t('customRequest.copy.p379'),
    price: t('customRequest.copy.p388'),
  },
]);

const previewVideoLengthOptions = computed(() => [
  {
    value: '5m-paid',
    label: t('customRequest.copy.p389'),
    price: t('customRequest.copy.p390'),
  },
]);

const previewKinksOptions = computed(() => [
  { id: 'peach', label: t('customRequest.copy.p391'), price: t('customRequest.copy.p392'), checked: true },
  { id: 'orange', label: t('customRequest.copy.p393'), price: t('customRequest.copy.p392'), checked: false },
  { id: 'mango', label: t('customRequest.copy.p394'), price: t('customRequest.copy.p392'), checked: false },
]);

const previewClipsOptions = computed(() => [
  { id: 'cosplay', label: t('customRequest.copy.p395'), price: t('customRequest.copy.p392'), checked: true },
  { id: 'socks', label: t('customRequest.copy.p396'), price: t('customRequest.copy.p392'), checked: false },
  { id: 'stockings', label: t('customRequest.copy.p397'), price: t('customRequest.copy.p392'), checked: false },
]);

const previewOptions = computed(() => (
  previewFlow.value === 'kinks' ? previewKinksOptions.value : previewClipsOptions.value
));

const previewBind = computed(() => ({
  flow: previewFlow.value,
  introText: previewIntro.value,
  options: previewOptions.value,
  deliveryOptions: previewDeliveryOptions.value,
  videoLengthOptions: previewVideoLengthOptions.value,
  delivery: '4w-free',
  videoLength: '5m-paid',
}));

onMounted(() => {
  checkPreviewBreakpoint();
  window.addEventListener('resize', checkPreviewBreakpoint);

  engine.initialize({ fromUrl: false });
  engine.setState('kinks.options', [
    { id: '1', name: t('customRequest.copy.p619'), price: '50' },
    { id: '2', name: t('customRequest.copy.p620'), price: '20' },
    { id: '3', name: t('customRequest.copy.p621'), price: '50' },
  ], { silent: true });
  engine.setState('kinks.description', t('customRequest.copy.p618'), { silent: true });
  engine.setState('clips.description', t('customRequest.copy.p406'), { silent: true });
  engine.setState('clips.options', [
    { id: '1', name: t('customRequest.copy.p395'), price: '50' },
    { id: '2', name: t('customRequest.copy.p396'), price: '20' },
    { id: '3', name: t('customRequest.copy.p397'), price: '50' },
  ], { silent: true });
  fieldsReady.value = true;
});

function openForm(flow) {
  engine.goToStep(flow === 'kinks' ? CPR_SETTING_STEP.editKinks : CPR_SETTING_STEP.editClips);
}

function onPreviewFlow(next) {
  if (next === previewFlow.value) return;
  openForm(next);
}

function plainText(value) {
  return String(value || '').replace(/<[^>]*>/g, '').trim();
}

function onSave() {
  if (!canSave.value) return;
  if (formKey.value === 'clips' && !plainText(engine.getState('clips.description'))) {
    engine.goToStep(CPR_SETTING_STEP.editClipsError);
    return;
  }
  engine.goToStep(CPR_SETTING_STEP.list);
}

function updateListItem(listKey, id, field, value) {
  const next = activeForm.value[listKey].map((option) => (
    option.id === id ? { ...option, [field]: value } : option
  ));
  engine.setState(`${formKey.value}.${listKey}`, next);
}

function removeListItem(listKey, id) {
  engine.setState(
    `${formKey.value}.${listKey}`,
    activeForm.value[listKey].filter((option) => option.id !== id),
  );
}

function addOption() {
  engine.setState(`${formKey.value}.options`, [
    ...activeForm.value.options,
    { id: `${Date.now()}`, name: '', price: '' },
  ]);
}

function addDeliveryExtra() {
  engine.setState(`${formKey.value}.deliveryExtras`, [
    ...(activeForm.value.deliveryExtras || []),
    { id: `${Date.now()}`, name: '', price: '' },
  ]);
}

function addVideoLengthExtra() {
  engine.setState('clips.videoLengthExtras', [
    ...activeForm.value.videoLengthExtras,
    { id: `${Date.now()}`, name: '', price: '' },
  ]);
}
</script>
