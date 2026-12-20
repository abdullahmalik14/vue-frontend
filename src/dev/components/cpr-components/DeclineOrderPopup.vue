<template>
  <!-- Decline custom order form (Figma 14:177444 / options 14:177457) — UI only -->
  <div data-component="decline-order-popup"
    class="flex w-full max-w-[547px] flex-col items-start gap-2 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full items-start justify-between gap-2">
      <Heading
        tag="h2"
        theme="custom"
        no-wrap
        add-class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        :text="title || t('customRequest.copy.p569')"
      />
      <button data-action="close"
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
        :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
        @click="emit('close')"
      >
        <img :src="closeIcon || iconSrc.close" alt="" class="size-6" />
      </button>
    </div>

    <div class="flex w-full flex-col items-start gap-4">
      <Paragraph
        no-wrap
        font-size="text-base"
        font-weight="font-normal"
        font-color="text-[#344054] dark:text-[#bdb8af]"
        layout-class="w-full leading-6"
        :text="description || t('customRequest.copy.p570')"
      />

      <div class="flex w-full flex-col items-start gap-6">
        <div class="relative z-20 flex w-full flex-col gap-1.5">
          <label class="text-sm font-medium leading-5 text-[#667085] dark:text-[#9e9589]">
            {{ reasonLabel || t('customRequest.copy.p571') }}
          </label>
          <UnifiedSelect
            :model-value="selectedReason"
            :options="resolvedReasonOptions"
            :placeholder="reasonPlaceholder || t('customRequest.copy.p572')"
            variant="cprDecline"
            name="cpr-decline-reason"
            dropdown-max-height="max-h-none"
            button-class="!rounded-none !rounded-t-[2px] md:!rounded-none md:!rounded-t-[2px] !border-black dark:!border-[#181a1b]"
            @update:model-value="onReasonUpdate"
          />
        </div>

        <DashboardTextInput
          v-model="details"
          :label-text="detailsLabel || t('customRequest.copy.p573')"
          show-label
          type="textarea"
          text-area-rows="5"
          :placeholder="detailsPlaceholder || t('customRequest.copy.p543')"
          wrapper-class="!h-auto !min-h-[6.5rem] !items-start !py-2"
        />
      </div>
    </div>

    <!-- Below 768 the decline form follows the Figma flow: block choices, then Cancel and Decline Order. -->
    <div class="flex w-full flex-col gap-2 md:hidden">
      <button
        v-for="option in blockOptions"
        :key="option.id"
        type="button"
        class="flex w-full min-w-0 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left"
        @click="toggleBlockOption(option.id)"
      >
        <span
          class="relative box-border flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-solid"
          :class="option.checked ? 'border-[#FF4405] bg-[#FF4405]' : 'border-[#D0D5DD] bg-white dark:bg-[#181a1b]'"
          aria-hidden="true"
        >
          <svg
            v-if="option.checked"
            viewBox="0 0 16 16"
            fill="none"
            class="size-2.5"
          >
            <path
              d="M3.5 8.25L6.75 11.5L12.5 4.5"
              stroke="#FFFFFF"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        <span class="min-w-0 text-sm font-medium leading-5 text-[#FF4405] dark:text-[#ff571e]">
          {{ option.label }}
        </span>
      </button>
    </div>

    <div class="hidden items-center md:flex">
      <DashboardPrimaryButton data-action="decline"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p120')"
        :wrapper-overrides="btnWrappers"
        @click="submitDecline"
      />
    </div>

    <div class="flex w-full items-center gap-2 md:hidden">
      <DashboardPrimaryButton
        data-action="cancel"
        theme="cprWaitPopupCancel"
        :text="t('customRequest.copy.p115')"
        :wrapper-overrides="btnWrappers"
        @click="emit('close')"
      />
      <div class="min-w-0 flex-1">
        <DashboardPrimaryButton
          data-action="decline-mobile"
          theme="cprWaitPopupConfirm"
          :text="confirmText || t('customRequest.copy.p120')"
          custom-class="!w-full !min-w-0 !max-w-none"
          :wrapper-overrides="btnWrappers"
          @click="submitDecline"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { computed, ref, watch } from 'vue';
import { useCprSrcMap } from './cprAssets.js';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ close: 'x-close.svg' });

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  reasonLabel: {
    type: String,
    default: '',
  },
  reasonPlaceholder: {
    type: String,
    default: '',
  },
  reasonOptions: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: String,
    default: '',
  },
  detailsLabel: {
    type: String,
    default: '',
  },
  detailsPlaceholder: {
    type: String,
    default: '',
  },
  detailsModelValue: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: '',
  },
  closeIcon: {
    type: String,
    default: '',
  },
  closeAriaLabel: {
    type: String,
    default: '',
  },
  partyHandle: {
    type: String,
    default: '',
  },
});

const emit = defineEmits([
  'close',
  'decline',
  'update:modelValue',
  'update:detailsModelValue',
]);

const resolvedReasonOptions = computed(() => (
  props.reasonOptions.length
    ? props.reasonOptions
    : [
        { value: 'unacceptable', label: t('customRequest.copy.p574') },
        { value: 'delivery', label: t('customRequest.copy.p575') },
        { value: 'negotiation', label: t('customRequest.copy.p576') },
        { value: 'other', label: t('customRequest.copy.p577') },
      ]
));

const selectedReason = ref(props.modelValue);
const details = ref(props.detailsModelValue);
const blockCustomRequest = ref(true);
const blockEverything = ref(true);

const blockHandle = computed(() => {
  const raw = String(props.partyHandle || '').trim();
  if (!raw) return '@mangoes';
  return raw.startsWith('@') ? raw : `@${raw}`;
});

function withBlockHandle(text) {
  return String(text || '').replace(/@\S+/, blockHandle.value);
}

const blockOptions = computed(() => [
  {
    id: 'custom-request',
    checked: blockCustomRequest.value,
    label: withBlockHandle(t('customRequest.copy.p022')),
  },
  {
    id: 'everything',
    checked: blockEverything.value,
    label: withBlockHandle(t('customRequest.copy.p015')),
  },
]);

function toggleBlockOption(id) {
  if (id === 'custom-request') blockCustomRequest.value = !blockCustomRequest.value;
  else blockEverything.value = !blockEverything.value;
}

function submitDecline() {
  emit('decline', {
    reason: selectedReason.value,
    details: details.value,
    blockCustomRequest: blockCustomRequest.value,
    blockEverything: blockEverything.value,
  });
}

watch(
  () => props.modelValue,
  (val) => {
    selectedReason.value = val;
  },
);

watch(selectedReason, (val) => {
  emit('update:modelValue', val);
});

watch(
  () => props.detailsModelValue,
  (val) => {
    details.value = val;
  },
);

watch(details, (val) => {
  emit('update:detailsModelValue', val);
});

function onReasonUpdate(val) {
  selectedReason.value =
    val && typeof val === 'object' ? (val.value ?? '') : (val ?? '');
}

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
