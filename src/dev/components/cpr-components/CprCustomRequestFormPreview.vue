<template>
  <!-- Fan custom request form card (Figma 14:175442 / 14:175653) — flow: kinks | clips -->
  <article data-component="cpr-custom-request-form-preview"
    class="flex w-full flex-col bg-[rgba(34,34,34,0.9)]"
    :class="fillHeight ? 'h-full max-w-none min-h-0' : 'max-w-[531px]'"
  >
    <!-- Hero -->
    <div class="relative aspect-[531/150] w-full shrink-0 overflow-hidden">
      <img
        :src="heroImage || iconSrc.hero"
        alt=""
        class="absolute inset-0 size-full object-cover opacity-90"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"
      />
      <div
        class="absolute inset-0 flex flex-col justify-between p-4 drop-shadow-[0_0_4px_rgba(0,0,0,0.5)]"
      >
        <div class="flex w-[180px] min-w-[104px] flex-col gap-1">
          <div class="flex items-center gap-1">
            <p class="truncate text-sm font-medium leading-5 text-white">
              {{ creatorName || t('customRequest.copy.p239') }}
            </p>
            <img
              v-if="verifiedIcon || iconSrc.verified"
              :src="verifiedIcon || iconSrc.verified"
              alt=""
              class="size-2.5 shrink-0"
            />
          </div>
          <p class="text-xs font-medium leading-[18px] text-white">
            {{ creatorHandle || t('customRequest.copy.p434') }}
          </p>
        </div>
        <p
          class="text-2xl font-medium leading-8 text-white [text-shadow:0_0_8px_rgba(0,0,0,0.25)]"
        >
          {{ cardTitle || t('customRequest.copy.p066') }}
        </p>
      </div>
    </div>

    <!-- Scrollable form -->
    <div
      class="relative flex w-full flex-col gap-4 p-4 backdrop-blur-[25px] drop-shadow-[0_0_4px_rgba(0,0,0,0.5)]"
      :class="fillHeight ? 'min-h-0 flex-1' : ''"
    >
      <div
        ref="scrollBodyRef"
        class="cpr-form-preview-scroll flex w-full flex-col gap-5 overflow-x-clip overflow-y-auto"
        :class="fillHeight ? 'min-h-0 flex-1' : ''"
        :style="fillHeight ? undefined : (scrollMaxHeight ? { maxHeight: scrollMaxHeight } : undefined)"
        @scroll="updateScrollThumb"
      >
        <div class="flex w-full flex-col gap-[15px]">
          <p class="text-lg font-semibold leading-7 text-white">
            {{ requestTypeQuestion || t('customRequest.copy.p435') }}
          </p>
          <div class="flex w-full gap-2">
            <DashboardPrimaryButton
              :theme="
                isKinks
                  ? 'cprFormPreviewFlowActive'
                  : 'cprFormPreviewFlowInactive'
              "
              :text="t('customRequest.copy.p309')"
              :left-icon="kinksTabIcon || iconSrc.kinks"
              custom-class="!flex-1"
              :wrapper-overrides="btnWrappers"
              @click="setFlow('kinks')"
            />
            <DashboardPrimaryButton
              :theme="
                isClips
                  ? 'cprFormPreviewFlowActive'
                  : 'cprFormPreviewFlowInactive'
              "
              :text="t('customRequest.copy.p311')"
              :left-icon="clipsTabIcon || iconSrc.clips"
              custom-class="!flex-1"
              :wrapper-overrides="btnWrappers"
              @click="setFlow('clips')"
            />
          </div>
        </div>

        <Paragraph
          v-if="introText"
          theme="custom"
          no-wrap
          :text="introText"
          add-class="w-full text-sm font-medium leading-5 text-[#FCFCFD] [text-shadow:0_0_8px_rgba(0,0,0,0.25)]"
        />

        <DashboardTextInput
          v-model="descriptionProxy"
          type="textarea"
          text-area-rows="4"
          :placeholder="descriptionPlaceholder || t('customRequest.copy.p314')"
          :wrapper-class="textareaWrapperClass"
          :input-class="textareaInputClass"
        />

        <div class="flex w-full flex-col gap-[15px]">
          <p class="text-lg font-semibold leading-7 text-white">
            {{ deliveryLabel || t('customRequest.copy.p436') }}
          </p>
          <UnifiedSelect
            :model-value="deliveryProxy"
            :options="deliveryOptions"
            variant="cprFormPreview"
            name="cpr-preview-delivery"
            dropdown-max-height="max-h-60"
            :button-class="selectButtonClass"
            @update:model-value="onDeliveryUpdate"
          />
        </div>

        <div
          v-if="isClips && videoLengthOptions?.length"
          class="flex w-full flex-col gap-[15px]"
        >
          <p class="text-lg font-semibold leading-7 text-white">
            {{ videoLengthLabel || t('customRequest.copy.p437') }}
          </p>
          <UnifiedSelect
            :model-value="videoLengthProxy"
            :options="videoLengthOptions"
            variant="cprFormPreview"
            :name="`cpr-preview-video-length-${uid}`"
            dropdown-max-height="max-h-60"
            :button-class="selectButtonClass"
            @update:model-value="onVideoLengthUpdate"
          />
        </div>

        <p class="text-lg font-semibold leading-7 text-white">
          {{ additionalOptionsLabel || t('customRequest.copy.p438') }}
        </p>
        <CheckboxGroup
          v-for="(opt, index) in optionRows"
          :key="opt.id ?? index"
          v-model="opt.checked"
          theme="cprPreviewOption"
        >
          <template #label>
            <span
              class="flex min-w-0 flex-1 items-center justify-between gap-2"
            >
              <span class="truncate text-white">{{ opt.label }}</span>
              <span
                v-if="opt.price"
                class="shrink-0 whitespace-nowrap text-[#07F468]"
                >{{ opt.price }}</span
              >
            </span>
          </template>
        </CheckboxGroup>
      </div>

      <!-- Figma 14:175489 — 4×160px thumb, right 4px, no track -->
      <div
        v-if="showScrollThumb && scrollThumbVisible"
        ref="scrollThumbRef"
        role="scrollbar"
        aria-orientation="vertical"
        class="cpr-form-preview-scroll-thumb absolute top-4 z-[2] touch-none select-none cursor-grab active:cursor-grabbing"
        :class="isThumbDragging ? '' : 'transition-transform duration-75 ease-out'"
        :style="scrollThumbStyle"
        @pointerdown="onThumbPointerDown"
        @pointermove="onThumbPointerMove"
        @pointerup="endThumbDrag"
        @pointercancel="endThumbDrag"
        @wheel.prevent="onThumbWheel"
      />
    </div>

    <!-- Footer -->
    <div class="flex h-[74px] w-full shrink-0 items-stretch bg-[#0C111D]">
      <div
        class="flex min-w-0 flex-1 flex-col justify-center gap-1 px-3 py-2.5"
      >
        <p
          class="text-xs font-medium leading-normal tracking-[0.015em] text-white"
        >
          {{ subtotalLabel || t('customRequest.copy.p439') }}
        </p>
        <p class="text-2xl font-semibold leading-8 text-[#07F468]">
          {{ subtotal || t('customRequest.copy.p440') }}
        </p>
      </div>

      <DashboardPrimaryButton data-action="send"
        :theme="sendButtonTheme"
        :text="sendButtonText || t('customRequest.copy.p441')"
        :right-icon="sendButtonIcon || iconSrc.send"
        :wrapper-overrides="btnWrappers"
        @click="emit('send')"
      />
    </div>
  </article>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
} from 'vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import {
  CPR_PREVIEW_SCROLL_THUMB_HEIGHT_PX,
  CPR_PREVIEW_SCROLL_THUMB_RIGHT_PX,
  CPR_PREVIEW_SELECT_BUTTON,
  CPR_PREVIEW_TEXTAREA_INPUT,
  CPR_PREVIEW_TEXTAREA_WRAPPER,
} from './cprCustomRequestPreviewTheme.js';

const { t } = useI18n();

const iconSrc = useCprSrcMap({
  hero: 'avatar-mango.png',
  verified: 'verified-tick.svg',
  kinks: 'kinks-form-triangle.svg',
  clips: 'film-clips-header.svg',
  send: 'send-01.svg',
});

const props = defineProps({
  flow: {
    type: String,
    default: 'kinks',
    validator: (v) => ['kinks', 'clips'].includes(v),
  },
  heroImage: {
    type: String,
    default: '',
  },
  verifiedIcon: {
    type: String,
    default: '',
  },
  creatorName: {
    type: String,
    default: '',
  },
  creatorHandle: {
    type: String,
    default: '',
  },
  cardTitle: {
    type: String,
    default: '',
  },
  requestTypeQuestion: {
    type: String,
    default: '',
  },
  kinksTabIcon: {
    type: String,
    default: '',
  },
  clipsTabIcon: {
    type: String,
    default: '',
  },
  introText: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  descriptionPlaceholder: {
    type: String,
    default: '',
  },
  deliveryLabel: {
    type: String,
    default: '',
  },
  delivery: {
    type: [String, Object],
    default: '4w-free',
  },
  deliveryOptions: {
    type: Array,
    default: () => [],
  },
  videoLengthLabel: {
    type: String,
    default: '',
  },
  videoLength: {
    type: [String, Object],
    default: '5m',
  },
  videoLengthOptions: {
    type: Array,
    default: () => [],
  },
  additionalOptionsLabel: {
    type: String,
    default: '',
  },
  options: {
    type: Array,
    default: () => [],
  },
  subtotalLabel: {
    type: String,
    default: '',
  },
  subtotal: {
    type: String,
    default: '',
  },
  sendButtonText: {
    type: String,
    default: '',
  },
  sendButtonIcon: {
    type: String,
    default: '',
  },
  sendButtonTheme: {
    type: String,
    default: 'cprFormPreviewSendRequest',
  },
  scrollMaxHeight: {
    type: String,
    default: '500px',
  },
  /** Drawer / popup — fill BasePopup height (Figma 14:198022) */
  fillHeight: {
    type: Boolean,
    default: false,
  },
  showScrollThumb: {
    type: Boolean,
    default: true,
  },
  textareaWrapperClass: {
    type: String,
    default: CPR_PREVIEW_TEXTAREA_WRAPPER,
  },
  textareaInputClass: {
    type: String,
    default: CPR_PREVIEW_TEXTAREA_INPUT,
  },
  selectButtonClass: {
    type: String,
    default: CPR_PREVIEW_SELECT_BUTTON,
  },
});

const emit = defineEmits([
  'update:flow',
  'update:description',
  'update:delivery',
  'update:videoLength',
  'send',
]);

const uid = useId();

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const isKinks = computed(() => props.flow === 'kinks');
const isClips = computed(() => props.flow === 'clips');

const optionRows = computed(() => props.options);

const descriptionProxy = computed({
  get: () => props.description,
  set: (v) => emit('update:description', v),
});

const deliveryProxy = computed(() => props.delivery);
const videoLengthProxy = computed(() => props.videoLength);

function setFlow(next) {
  emit('update:flow', next);
}

function onDeliveryUpdate(val) {
  emit(
    'update:delivery',
    val && typeof val === 'object' ? (val.value ?? val) : val,
  );
}

function onVideoLengthUpdate(val) {
  emit(
    'update:videoLength',
    val && typeof val === 'object' ? (val.value ?? val) : val,
  );
}

const scrollBodyRef = ref(null);
const scrollThumbRef = ref(null);
const scrollThumbTop = ref(0);
const scrollThumbVisible = ref(false);
const isThumbDragging = ref(false);

let thumbDragStartY = 0;
let thumbDragStartScrollTop = 0;

const scrollThumbHeightPx = computed(() => {
  const el = scrollBodyRef.value;
  const viewport = el?.clientHeight ?? 0;
  return Math.min(CPR_PREVIEW_SCROLL_THUMB_HEIGHT_PX, viewport);
});

const scrollThumbStyle = computed(() => ({
  right: `${CPR_PREVIEW_SCROLL_THUMB_RIGHT_PX}px`,
  width: '12px',
  height: `${scrollThumbHeightPx.value}px`,
  transform: `translateY(${scrollThumbTop.value}px)`,
  background:
    'linear-gradient(to right, transparent 0, transparent 8px, rgba(217,217,217,0.5) 8px, rgba(217,217,217,0.5) 12px)',
}));

function updateScrollThumb() {
  const el = scrollBodyRef.value;
  if (!el) return;

  const { scrollTop, scrollHeight, clientHeight } = el;
  const maxScroll = scrollHeight - clientHeight;

  if (maxScroll <= 1) {
    scrollThumbVisible.value = false;
    return;
  }

  scrollThumbVisible.value = true;
  const thumbH = Math.min(CPR_PREVIEW_SCROLL_THUMB_HEIGHT_PX, clientHeight);
  const travel = clientHeight - thumbH;
  scrollThumbTop.value = travel > 0 ? (scrollTop / maxScroll) * travel : 0;
}

function onThumbPointerDown(event) {
  const el = scrollBodyRef.value;
  const thumb = scrollThumbRef.value;
  if (!el || !thumb || event.button !== 0) return;

  isThumbDragging.value = true;
  thumbDragStartY = event.clientY;
  thumbDragStartScrollTop = el.scrollTop;
  thumb.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function onThumbPointerMove(event) {
  if (!isThumbDragging.value) return;
  const el = scrollBodyRef.value;
  if (!el) return;

  const { scrollHeight, clientHeight } = el;
  const maxScroll = scrollHeight - clientHeight;
  const thumbH = Math.min(CPR_PREVIEW_SCROLL_THUMB_HEIGHT_PX, clientHeight);
  const travel = clientHeight - thumbH;
  if (travel <= 0 || maxScroll <= 0) return;

  const deltaY = event.clientY - thumbDragStartY;
  const scrollDelta = (deltaY / travel) * maxScroll;
  el.scrollTop = Math.min(
    maxScroll,
    Math.max(0, thumbDragStartScrollTop + scrollDelta),
  );
  event.preventDefault();
}

function endThumbDrag(event) {
  if (!isThumbDragging.value) return;
  isThumbDragging.value = false;
  scrollThumbRef.value?.releasePointerCapture(event.pointerId);
}

function onThumbWheel(event) {
  const el = scrollBodyRef.value;
  if (!el) return;
  el.scrollTop += event.deltaY;
}

let resizeObserver;

onMounted(() => {
  nextTick(() => updateScrollThumb());
  const el = scrollBodyRef.value;
  if (el && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateScrollThumb());
    resizeObserver.observe(el);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});

watch(
  () => [props.flow, props.options?.length],
  () => nextTick(() => updateScrollThumb()),
);
</script>

<style scoped>
.cpr-form-preview-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.cpr-form-preview-scroll::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

</style>