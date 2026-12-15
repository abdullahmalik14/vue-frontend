<template>
  <!-- CPR clips upload — steps via stateEngine (never useMediaUploaderStore) -->
  <div
    data-component="cpr-upload-clip-popup"
    class="relative flex w-full flex-col"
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

    <div class="flex w-full flex-col gap-4 p-4">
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
        <MediaUploadProgressState
          :progress="engine.state.progress"
          :phase="isProcessing ? 'processing' : 'uploading'"
          @cancel="cancelUpload"
        />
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

        <div class="flex w-full items-center justify-end gap-4 pt-2">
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
      </template>
    </div>

    <!-- Discard confirm (Figma 14:191153) — fixed screen center -->
    <Teleport to="body">
      <div
        v-if="showDiscardConfirm"
        class="fixed inset-0 z-[23000] flex items-center justify-center bg-black/5 backdrop-blur-[7.5px] p-4"
        @click.self="showDiscardConfirm = false"
      >
        <div
          class="flex w-full max-w-[416px] flex-col gap-6 rounded-[5px] bg-white/90 p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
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
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-10 min-w-[100px] items-center justify-center border-0 bg-transparent px-[9px] py-2 text-base font-medium leading-6 text-[#FF4405]"
              @click="showDiscardConfirm = false"
            >
              {{ t('customRequest.copy.p115') }}
            </button>
            <button
              type="button"
              class="inline-flex h-10 min-w-[100px] items-center justify-center border-0 bg-[#FF4405] px-[9px] py-2 text-base font-medium leading-6 text-white"
              @click="onDiscardConfirm"
            >
              {{ t('customRequest.copy.p641') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- View source clip (Figma 14:191155) -->
    <Teleport to="body">
      <div
        v-if="showViewSource"
        class="fixed inset-0 z-[23000] flex items-center justify-center bg-black/75 p-4"
        @click.self="closeViewSource"
      >
        <div
          class="relative flex h-[min(688px,85vh)] w-full max-w-[1089px] overflow-hidden rounded-sm shadow-[0px_0px_10px_0px_rgba(0,0,0,0.5)]"
        >
          <img
            v-if="viewerPoster"
            :src="viewerPoster"
            alt=""
            class="absolute inset-0 size-full object-cover"
          />
          <div class="absolute inset-0 bg-black/40" />

          <div class="relative z-[1] flex size-full flex-col">
            <div class="flex items-start justify-between gap-4 p-8">
              <div class="flex min-w-0 items-center gap-2">
                <img :src="icons.film" alt="" class="size-8 shrink-0 brightness-0 invert" />
                <p class="truncate text-2xl font-medium leading-8 text-[#FCFCFD]">
                  {{ viewerTitle }}
                </p>
              </div>
              <DashboardPrimaryButton
                theme="cprEscalateSupport"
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
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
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

const props = defineProps({
  modelValue: { type: Boolean, default: true },
});

const emit = defineEmits(['back', 'cancel', 'submitted']);

const { t } = useI18n();
const { assets } = useMediaUploaderAssets();
const icons = useCprSrcMap({
  back: 'chevron-left.svg',
  film: 'film-02.svg',
  trash: 'chat-trash-03.svg',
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

const videoAccept =
  'video/mp4,video/avi,video/quicktime,video/x-matroska,video/x-ms-wmv,video/webm,video/ogg';

const dropzoneClass =
  'cursor-pointer border-2 border-transparent bg-black/5 rounded-xl p-2 h-[450px] flex flex-col items-center justify-center hover:border-dark-text hover:bg-black/10 group relative dark:hover:border-border-input-dark';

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
  showDiscardConfirm.value = true;
}

async function onDiscardConfirm() {
  showDiscardConfirm.value = false;
  await resetToIdleFromThumbnail();
}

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
  engine.setState('showSuccessToast', true);
  clearToastTimer();
  toastTimer = setTimeout(() => {
    engine.setState('showSuccessToast', false);
  }, 4000);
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
  let stableMedia = engine.state.mediaUrl;
  if (mediaFile.value instanceof File && isBlobUrl(stableMedia)) {
    try {
      const dataUrl = await fileToDataUrl(mediaFile.value);
      if (dataUrl) {
        revokeIfBlobUrl(stableMedia);
        stableMedia = dataUrl;
        engine.setState('mediaUrl', dataUrl, { silent: true });
      }
    } catch {
      /* keep blob for session */
    }
  }

  const payload = {
    mediaUrl: stableMedia,
    mediaFileName: engine.state.mediaFileName,
    thumbnailUrl: selectedThumbUrl.value || stableMedia,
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

onMounted(() => {
  engine.initialize({ fromUrl: false });
});

onBeforeUnmount(() => {
  resetAll();
});
</script>
