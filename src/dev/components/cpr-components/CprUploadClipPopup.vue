<template>
  <!-- CPR clips upload — steps via stateEngine (never useMediaUploaderStore) -->
  <div
    data-component="cpr-upload-clip-popup"
    class="relative flex min-h-0 w-full flex-1 flex-col"
  >
    <div class="flex w-full shrink-0 flex-col px-4 py-4">
      <button
        type="button"
        class="inline-flex w-fit items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium uppercase leading-[18px] text-[#344054] dark:text-[#bdb8af]"
        @click="onBack"
      >
        <img :src="icons.back" alt="" class="size-4 object-contain" />
        {{ t('customRequest.copy.p079') }}
      </button>
    </div>

    <NotificationCard
      v-if="engine.state.showSuccessToast"
      theme="cprOrderInline"
      variant="success-teal"
      :title="t('customRequest.copy.p198')"
      :icon="successTickUrl"
      :closable="false"
      class="mx-0"
      @update:model-value="onSuccessToastVisibility"
    >
      <template #actions>
        <DashboardPrimaryButton
          theme="cprToastViewSource"
          :text="t('customRequest.copy.p111')"
          :left-icon="eyeIconUrl"
          :wrapper-overrides="btnWrappers"
          @click="openViewSource"
        />
      </template>
    </NotificationCard>

    <div class="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto p-4">
      <template v-if="isIdle">
        <ThumbnailUploader
          :title="t('mediaUploader.thumbnailUploader.title')"
          :subtitle="t('mediaUploader.uploadPopup.drop.video')"
          :file-info="t('mediaUploader.uploadPopup.formats.video')"
          :accept="videoAccept"
          :use-media-store="false"
          :show-selected-name="false"
          icon-variant="badge"
          full-area-click
          :wrapper-class="dropzoneClass"
          inner-wrapper-class="gap-1 w-full flex flex-col justify-center items-center self-stretch border-2 border-dashed border-transparent"
          title-class="text-sm leading-5 text-center font-normal text-text-quaternary dark:text-text-badge-dark"
          title-highlight-class="font-semibold text-text-primary dark:text-timberwolf"
          file-info-class="text-text-quaternary text-xs leading-[1.125rem] text-center mb-0 dark:text-text-badge-dark"
          @file-selected="onFileSelected"
        />
      </template>

      <template v-else-if="isUploading || isProcessing">
        <!-- Below 768 the shared progress box collapses; keep the desktop 450px area so Cancel stays bottom-right. Below 375 the box is h-48. -->
        <div class="h-[450px] w-full max-[374px]:h-48">
          <MediaUploadProgressState
            class="h-full min-h-full"
            :progress="engine.state.progress"
            :phase="isProcessing ? 'processing' : 'uploading'"
            @cancel="cancelUpload"
          />
        </div>
      </template>

      <template v-else-if="isThumbnail">
        <Heading
          tag="h4"
          theme="custom"
          no-wrap
          add-class="text-text-quaternary text-sm font-[700] leading-normal not-italic"
          :text="t('mediaUploader.preview.thumbnailSettings')"
        />

        <MediaUploadTypeTabs
          :tabs="thumbnailTabs"
          :model-value="thumbnailTab"
          :tabs-aria-label="t('mediaUploader.preview.thumbnailSettings')"
          reverse-chevron
          @update:model-value="onThumbnailTab"
        />

        <!-- CPR-only stacked layout (Figma 14:191006): preview full width, grid below -->
        <div
          v-if="thumbnailTab === CPR_UPLOAD_CLIP_SUBSTEP.chooseScreenshot"
          class="flex w-full flex-col gap-2"
        >
          <div class="w-full overflow-hidden rounded-[2px] bg-gray-100 dark:bg-[#181a1b]">
            <img
              v-if="selectedThumbUrl"
              :src="selectedThumbUrl"
              alt=""
              class="aspect-video w-full object-cover"
              :style="thumbBlurStyle"
            />
          </div>

          <div class="grid w-full grid-cols-5 gap-1">
            <button
              v-for="(thumb, index) in screenshotThumbs"
              :key="`${index}-${thumb}`"
              type="button"
              class="relative block w-full overflow-hidden rounded-[2px] p-0 leading-none focus:outline-none"
              @click="onSelectThumb(index)"
            >
              <img
                v-if="thumb"
                :src="thumb"
                alt=""
                class="block h-[70px] w-full rounded-[2px] object-cover outline outline-[3px] -outline-offset-[3px]"
                :class="index === engine.state.selectedThumbIndex
                  ? 'opacity-100 outline-[#0C111D] dark:outline-[#dbd8d3]'
                  : 'opacity-50 outline-transparent'"
              />
            </button>
          </div>

          <div class="flex items-center gap-2 pt-2">
            <CheckboxSwitch
              id="cpr-clip-blur-toggle"
              v-model="blurEnabled"
              :label="t('mediaUploader.thumbnail.blurToggle')"
              show-wrapper-label
            />
            <div :class="{ 'pointer-events-none opacity-50': !blurEnabled }">
              <BlurEffect v-model="blurLevel" />
            </div>
          </div>
        </div>

        <div v-else class="flex w-full flex-col gap-4">
          <ThumbnailUploader
            v-if="!engine.state.customThumbUrl"
            :title="t('mediaUploader.thumbnailUploader.title')"
            :subtitle="t('mediaUploader.preview.uploadThumbnail')"
            :file-info="t('mediaUploader.uploadPopup.formats.singleImage')"
            accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
            :use-media-store="false"
            :show-selected-name="false"
            icon-variant="badge"
            full-area-click
            :wrapper-class="dropzoneClass"
            inner-wrapper-class="gap-1 w-full flex flex-col justify-center items-center self-stretch border-2 border-dashed border-transparent"
            title-class="text-sm leading-5 text-center font-normal text-text-quaternary dark:text-text-badge-dark"
            title-highlight-class="font-semibold text-text-primary dark:text-timberwolf"
            file-info-class="text-text-quaternary text-xs leading-[1.125rem] text-center mb-0 dark:text-text-badge-dark"
            @file-selected="onCustomThumbSelected"
          />
          <div v-else class="relative w-full overflow-hidden rounded-xl">
            <img
              :src="engine.state.customThumbUrl"
              alt=""
              class="aspect-video w-full object-cover"
              :style="thumbBlurStyle"
            />
            <button
              v-if="deleteIconUrl"
              type="button"
              class="absolute right-0 top-0 z-10 flex h-6 w-6 cursor-pointer items-center justify-center border-0 bg-error p-0 hover:bg-error-light"
              :aria-label="t('mediaUploader.a11y.deleteIcon')"
              @click="clearCustomThumb"
            >
              <img :src="deleteIconUrl" :alt="t('mediaUploader.a11y.deleteIcon')" class="h-5 w-5" />
            </button>
            <div class="mt-3 flex items-center gap-2 px-1">
              <CheckboxSwitch
                id="cpr-clip-blur-upload"
                v-model="blurEnabled"
                :label="t('mediaUploader.thumbnail.blurToggle')"
                show-wrapper-label
              />
              <div :class="{ 'pointer-events-none opacity-50': !blurEnabled }">
                <BlurEffect v-model="blurLevel" />
              </div>
            </div>
          </div>
        </div>

      </template>
    </div>

    <div
      v-if="isThumbnail"
      class="mt-auto flex w-full shrink-0 items-center justify-end gap-4 "
    >
      <button
        type="button"
        class="border-0 bg-transparent p-0 text-base font-medium uppercase leading-6 tracking-wide text-black dark:text-[#e8e6e3]"
        @click="openDiscardConfirm"
      >
        {{ t('customRequest.copy.p115') }}
      </button>
      <DashboardPrimaryButton
        theme="cprEditDetail"
        :text="t('customRequest.copy.p029')"
        :left-icon="checkIconUrl"
        :wrapper-overrides="btnWrappers"
        @click="onSubmit"
      />
    </div>

    <!-- Discard confirm (Figma 14:191153). Below 768 it rises from the bottom; desktop stays centered in the order popup. -->
    <Teleport to="body">
      <div
        v-if="showDiscardConfirm"
        class="fixed inset-0 z-[22999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
        aria-hidden="true"
        @click="closeDiscardConfirm"
      />
    </Teleport>
    <BasePopup
      v-if="isCompact"
      :model-value="showDiscardConfirm"
      :popup-config="discardPopupConfig"
      @update:model-value="onDiscardPopupToggle"
    >
      <div class="flex w-full flex-col gap-6 rounded-b-none rounded-t-[10px] bg-white/90 p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90">
        <div class="flex flex-col gap-2">
          <p class="text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p639') }}
          </p>
          <p class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p640') }}
          </p>
        </div>
        <div class="flex w-full justify-between md:justify-end md:flex-end gap-2">
          <DashboardPrimaryButton
            theme="cprWaitPopupCancel"
            :text="t('customRequest.copy.p115')"
            custom-class="!w-full !min-w-0 !max-w-none"
            :wrapper-overrides="btnWrappers"
            @click="closeDiscardConfirm"
          />
          <DashboardPrimaryButton
            theme="cprWaitPopupConfirm"
            :text="t('customRequest.copy.p641')"
            custom-class="!w-full !min-w-0 !max-w-none"
            :wrapper-overrides="btnWrappers"
            @click="onDiscardConfirm"
          />
        </div>
      </div>
    </BasePopup>
    <Teleport to="body">
      <div
        v-if="showDiscardConfirm && !isCompact"
        class="fixed z-[23000] flex w-[416px] max-w-[calc(100%-32px)] flex-col gap-6 rounded-[5px] bg-white/90 p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
        :style="desktopDiscardStyle"
        @click.stop
      >
        <div class="flex flex-col gap-2">
          <p class="text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p639') }}
          </p>
          <p class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p640') }}
          </p>
        </div>
        <div class="flex items-center justify-between gap-2">
          <DashboardPrimaryButton
            theme="cprWaitPopupCancel"
            :text="t('customRequest.copy.p115')"
            :wrapper-overrides="btnWrappers"
            @click="closeDiscardConfirm"
          />
          <DashboardPrimaryButton
            theme="cprWaitPopupConfirm"
            :text="t('customRequest.copy.p641')"
            :wrapper-overrides="btnWrappers"
            @click="onDiscardConfirm"
          />
        </div>
      </div>
    </Teleport>

    <!-- View source clip (Figma 14:191155) -->
    <Teleport to="body">
      <div
        v-if="showViewSource"
        class="fixed inset-0 z-[23000] flex items-center justify-center bg-black/75 max-md:p-0 md:p-4"
        @click.self="closeViewSource"
      >
        <div
          class="relative flex h-full w-full overflow-hidden shadow-[0px_0px_10px_0px_rgba(0,0,0,0.5)] md:h-[min(688px,85vh)] md:max-w-[1089px] md:rounded-sm"
        >
          <img
            v-if="viewerPoster"
            :src="viewerPoster"
            alt=""
            class="absolute inset-0 size-full object-cover"
          />
          <div class="absolute inset-0 bg-black/40" />

          <div class="relative z-[1] flex size-full flex-col">
            <div class="flex items-start justify-between gap-4 p-4 md:p-8">
              <div class="flex min-w-0 items-center gap-2">
                <button
                  type="button"
                  class="inline-flex size-8 shrink-0 items-center justify-center border-0 bg-transparent p-0 md:hidden"
                  :aria-label="t('customRequest.copy.p004')"
                  @click="closeViewSource"
                >
                  <img :src="icons.back" alt="" class="size-6 brightness-0 invert" />
                </button>
                <img :src="icons.film" alt="" class="size-8 shrink-0 brightness-0 invert" />
                <p class="truncate text-2xl font-medium leading-8 text-[#FCFCFD]">
                  {{ viewerTitle }}
                </p>
              </div>
              <DashboardPrimaryButton
                theme="cprDeleteClip"
                :text="t('customRequest.copy.p642')"
                :left-icon="icons.trash"
                :wrapper-overrides="btnWrappers"
                @click="onDeleteClipFromViewer"
              />
            </div>

            <div class="flex flex-1 items-center justify-center">
              <div class="flex size-[120px] items-center justify-center rounded-full bg-white/10 backdrop-blur-[4px]">
                <svg class="size-14 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7L8 5z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import breakpoints from '@/composables/breakpoints.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import Heading from '@/components/ui/typography/Heading.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import CheckboxSwitch from '@/components/forms/checkboxes/CheckboxSwitch.vue';
import ThumbnailUploader from '@/components/media/uploader/parts/ThumbnailUploader.vue';
import MediaUploadProgressState from '@/components/media/uploader/parts/MediaUploadProgressState.vue';
import MediaUploadTypeTabs from '@/components/media/uploader/parts/MediaUploadTypeTabs.vue';
import BlurEffect from '@/components/media/uploader/parts/BlurEffect.vue';
import { useAssetUrl } from '@/composables/useAssetUrl.js';
import { useMediaUploaderAssets } from '@/composables/useMediaUploaderAssets.js';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import {
  CPR_UPLOAD_CLIP_STEP,
  CPR_UPLOAD_CLIP_SUBSTEP,
  createCprUploadClipEngine,
} from '@/dev/utils/customRequest/customRequestOrder.flow.js';
import { fileToDataUrl, isBlobUrl, revokeIfBlobUrl } from '@/utils/fileToDataUrl.js';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';

const props = defineProps({
  modelValue: { type: Boolean, default: true },
});

const emit = defineEmits(['back', 'cancel', 'submitted', 'close-order']);

const { t } = useI18n();
const { assets } = useMediaUploaderAssets();
const icons = useCprSrcMap({
  back: 'chevron-left.svg',
  film: 'film-02.svg',
  trash: 'delete-clip.png',
});
const { url: deleteIconUrl } = useAssetUrl('mediaUploader.deleteIcon');
const { url: successTickUrl } = useAssetUrl('mediaUploader.icon.gallerySuccessTick');
const { url: eyeIconUrl } = useAssetUrl('customRequest.icon.eye');
const { url: checkIconUrl } = useAssetUrl('customRequest.icon.checkCircleBroken');
const { url: screenshotIconUrl } = useAssetUrl('mediaUploader.icon.screenshot');
const { url: uploadIconUrl } = useAssetUrl('mediaUploader.icon.upload');

const engine = createCprUploadClipEngine();
const mediaFile = ref(null);
const showDiscardConfirm = ref(false);
const showViewSource = ref(false);
const discardClosesOrder = ref(false);
const isCompact = computed(() => breakpoints.state.mobile);
const desktopDiscardStyle = ref({
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
});
const discardPopupConfig = createDashboardSidebarSlideInConfig({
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
  forceZIndex: 23000,
});

function placeDesktopDiscard() {
  const detail = document.querySelector('[data-component="cpr-order-detail-popup"]');
  const rect = detail?.getBoundingClientRect();
  if (!rect?.width || !rect?.height) {
    desktopDiscardStyle.value = {
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
    };
    return;
  }
  desktopDiscardStyle.value = {
    left: `${Math.round(rect.left + rect.width / 2)}px`,
    top: `${Math.round(rect.top + rect.height / 2)}px`,
    transform: 'translate(-50%, -50%)',
  };
}

const videoAccept =
  'video/mp4,video/avi,video/quicktime,video/x-matroska,video/x-ms-wmv,video/webm,video/ogg';

const dropzoneClass =
  'cursor-pointer border-2 border-transparent bg-black/5 rounded-xl p-2 h-[450px] max-[374px]:h-48 flex flex-col items-center justify-center hover:border-dark-text hover:bg-black/10 group relative dark:hover:border-border-input-dark';

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

let progressTimer = null;
let toastTimer = null;

const isIdle = computed(() => engine.step === CPR_UPLOAD_CLIP_STEP.idle);
const isUploading = computed(() => engine.step === CPR_UPLOAD_CLIP_STEP.uploading);
const isProcessing = computed(() => engine.step === CPR_UPLOAD_CLIP_STEP.processing);
const isThumbnail = computed(() => engine.step === CPR_UPLOAD_CLIP_STEP.thumbnail);

const thumbnailTab = computed(
  () => engine.substep || CPR_UPLOAD_CLIP_SUBSTEP.chooseScreenshot,
);

const thumbnailTabs = computed(() => [
  {
    id: CPR_UPLOAD_CLIP_SUBSTEP.chooseScreenshot,
    label: t('mediaUploader.preview.chooseScreenshot'),
    icon: screenshotIconUrl.value,
  },
  {
    id: CPR_UPLOAD_CLIP_SUBSTEP.uploadThumbnail,
    label: t('mediaUploader.preview.uploadThumbnail'),
    icon: uploadIconUrl.value,
  },
]);

const screenshotThumbs = computed(() => {
  const { slideImage, thumbA, thumbB } = assets.value;
  return [
    slideImage,
    thumbA,
    thumbB,
    thumbA,
    thumbB,
    thumbA,
    thumbB,
    thumbA,
    thumbB,
    thumbB,
    thumbB,
    thumbB,
  ].filter(Boolean);
});

const selectedThumbUrl = computed(() => {
  if (
    thumbnailTab.value === CPR_UPLOAD_CLIP_SUBSTEP.uploadThumbnail
    && engine.state.customThumbUrl
  ) {
    return engine.state.customThumbUrl;
  }
  return screenshotThumbs.value[engine.state.selectedThumbIndex] || engine.state.mediaUrl || '';
});

const blurEnabled = computed({
  get: () => Boolean(engine.state.blurEnabled),
  set: (value) => engine.setState('blurEnabled', Boolean(value)),
});

const blurLevel = computed({
  get: () => engine.state.blurLevel || '20px',
  set: (value) => engine.setState('blurLevel', value || '20px'),
});

const thumbBlurStyle = computed(() => (
  blurEnabled.value ? { filter: `blur(${blurLevel.value})` } : {}
));

const viewerPoster = computed(() => selectedThumbUrl.value || engine.state.mediaUrl || '');

const viewerTitle = computed(() => {
  const name = engine.state.mediaFileName || 'Mangoscustomclip.mp4';
  const size = mediaFile.value?.size;
  if (!size) return name;
  const mb = Math.max(1, Math.round(size / (1024 * 1024)));
  return `${name} (${mb}MB)`;
});

function stopProgress() {
  if (progressTimer != null) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
}

function clearToastTimer() {
  if (toastTimer != null) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
}

function revokeMediaUrl() {
  revokeIfBlobUrl(engine.state.mediaUrl);
  engine.setState('mediaUrl', '', { silent: true });
  engine.setState('mediaFileName', '', { silent: true });
  mediaFile.value = null;
}

function revokeCustomThumbUrl() {
  revokeIfBlobUrl(engine.state.customThumbUrl);
  engine.setState('customThumbUrl', '', { silent: true });
}

async function resetAll() {
  stopProgress();
  clearToastTimer();
  showDiscardConfirm.value = false;
  showViewSource.value = false;
  revokeMediaUrl();
  revokeCustomThumbUrl();
  engine.setState('progress', 0, { silent: true });
  engine.setState('selectedThumbIndex', 0, { silent: true });
  engine.setState('blurEnabled', false, { silent: true });
  engine.setState('blurLevel', '20px', { silent: true });
  engine.setState('showSuccessToast', false, { silent: true });
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.idle, { reason: 'reset' });
  await engine.goToSubstep(null);
}

function onBack() {
  resetAll();
  emit('back');
}

function onSuccessToastVisibility(open) {
  engine.setState('showSuccessToast', Boolean(open));
}

function openViewSource() {
  showViewSource.value = true;
}

function closeViewSource() {
  showViewSource.value = false;
}

async function onDeleteClipFromViewer() {
  showViewSource.value = false;
  await resetToIdleFromThumbnail();
}

function openDiscardConfirm() {
  discardClosesOrder.value = false;
  showDiscardConfirm.value = true;
}

function closeDiscardConfirm() {
  showDiscardConfirm.value = false;
  discardClosesOrder.value = false;
}

function onDiscardEscape(event) {
  if (event.key !== 'Escape' || !showDiscardConfirm.value) return;
  event.preventDefault();
  event.stopPropagation();
  closeDiscardConfirm();
}

function onDiscardPopupToggle(open) {
  if (!open) closeDiscardConfirm();
}

/** Header close after upload: ask before leaving the thumbnail step. */
function promptDiscardIfNeeded() {
  if (!isThumbnail.value) return false;
  discardClosesOrder.value = true;
  showDiscardConfirm.value = true;
  return true;
}

async function onDiscardConfirm() {
  const closeOrder = discardClosesOrder.value;
  showDiscardConfirm.value = false;
  discardClosesOrder.value = false;
  await resetToIdleFromThumbnail();
  if (closeOrder) emit('close-order');
}

defineExpose({ promptDiscardIfNeeded });

async function resetToIdleFromThumbnail() {
  stopProgress();
  clearToastTimer();
  revokeMediaUrl();
  revokeCustomThumbUrl();
  engine.setState('progress', 0);
  engine.setState('showSuccessToast', false);
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.idle, { reason: 'thumbnail-discard' });
  await engine.goToSubstep(null);
}

async function onFileSelected(payload) {
  if (!payload?.objectUrl && !payload?.file) return;
  revokeMediaUrl();
  engine.setState('mediaUrl', payload.objectUrl || '');
  engine.setState('mediaFileName', payload.file?.name || '');
  mediaFile.value = payload.file || null;
  await startUploading();
}

async function startUploading() {
  stopProgress();
  engine.setState('progress', 0);
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.uploading, { reason: 'file-selected' });
  progressTimer = setInterval(() => {
    if (engine.step !== CPR_UPLOAD_CLIP_STEP.uploading) return;
    const next = engine.state.progress + Math.random() * 8 + 2;
    if (next >= 100) {
      engine.setState('progress', 100);
      stopProgress();
      startProcessing();
    } else {
      engine.setState('progress', next, { silent: true });
    }
  }, 180);
}

async function startProcessing() {
  stopProgress();
  engine.setState('progress', 0);
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.processing, { reason: 'upload-done' });
  progressTimer = setInterval(() => {
    if (engine.step !== CPR_UPLOAD_CLIP_STEP.processing) return;
    const next = engine.state.progress + Math.random() * 10 + 3;
    if (next >= 100) {
      engine.setState('progress', 100);
      stopProgress();
      goToThumbnail();
    } else {
      engine.setState('progress', next, { silent: true });
    }
  }, 160);
}

async function goToThumbnail() {
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.thumbnail, { reason: 'processing-done' });
  await engine.goToSubstep(CPR_UPLOAD_CLIP_SUBSTEP.chooseScreenshot);
  openSuccessToast();
}

function openSuccessToast() {
  clearToastTimer();
  engine.setState('showSuccessToast', true);
}

async function cancelUpload() {
  stopProgress();
  revokeMediaUrl();
  engine.setState('progress', 0);
  await engine.forceStep(CPR_UPLOAD_CLIP_STEP.idle, { reason: 'upload-cancel' });
}

async function onThumbnailTab(id) {
  await engine.goToSubstep(id || CPR_UPLOAD_CLIP_SUBSTEP.chooseScreenshot);
}

function onSelectThumb(index) {
  engine.setState('selectedThumbIndex', Number(index) || 0);
}

async function onCustomThumbSelected(payload) {
  revokeCustomThumbUrl();
  let url = payload?.objectUrl || '';
  if (payload?.file instanceof File) {
    try {
      const dataUrl = await fileToDataUrl(payload.file);
      if (dataUrl) {
        if (isBlobUrl(url)) revokeIfBlobUrl(url);
        url = dataUrl;
      }
    } catch {
      /* keep blob */
    }
  }
  engine.setState('customThumbUrl', url);
}

function clearCustomThumb() {
  revokeCustomThumbUrl();
}

async function onSubmit() {
  // Never persist full video as data URL — shared live-orders store + poll choke.
  const thumb = selectedThumbUrl.value || '';
  const leanThumb = thumb.startsWith('data:') && thumb.length > 80_000 ? '' : thumb;

  const payload = {
    mediaUrl: '',
    mediaFileName: engine.state.mediaFileName,
    thumbnailUrl: leanThumb.startsWith('blob:') ? '' : leanThumb,
    thumbnailTab: thumbnailTab.value,
    blurEnabled: blurEnabled.value,
    blurLevel: blurLevel.value,
  };
  emit('submitted', payload);
  await resetAll();
}

watch(
  () => props.modelValue,
  (open) => {
    if (!open) resetAll();
  },
);

watch(showDiscardConfirm, async (open) => {
  if (!open || isCompact.value) return;
  await nextTick();
  placeDesktopDiscard();
});

watch(isCompact, async (compact) => {
  if (!showDiscardConfirm.value || compact) return;
  await nextTick();
  placeDesktopDiscard();
});

onMounted(() => {
  engine.initialize({ fromUrl: false });
  window.addEventListener('resize', placeDesktopDiscard);
  window.addEventListener('keydown', onDiscardEscape, true);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', placeDesktopDiscard);
  window.removeEventListener('keydown', onDiscardEscape, true);
  resetAll();
});
</script>
