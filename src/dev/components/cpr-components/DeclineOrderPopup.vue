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

    <div class="flex items-center">
      <DashboardPrimaryButton data-action="decline"
        theme="cprWaitPopupConfirm"
        :text="confirmText || t('customRequest.copy.p120')"
        :wrapper-overrides="btnWrappers"
        @click="emit('decline', { reason: selectedReason, details })"
      />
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
