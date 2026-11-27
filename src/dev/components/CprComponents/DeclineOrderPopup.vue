<template>
  <!-- Decline custom order form (Figma 14:177444 / options 14:177457) — UI only -->
  <div
    class="flex w-full max-w-[547px] flex-col items-start gap-2 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full items-start justify-between gap-2">
      <Heading
        tag="h2"
        theme="custom"
        no-wrap
        add-class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
        :text="title"
      />
      <button
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
        :aria-label="closeAriaLabel"
        @click="emit('close')"
      >
        <img :src="closeIcon" alt="" class="size-6" />
      </button>
    </div>

    <div class="flex w-full flex-col items-start gap-4">
      <Paragraph
        no-wrap
        font-size="text-base"
        font-weight="font-normal"
        font-color="text-[#344054] dark:text-[#bdb8af]"
        layout-class="w-full leading-6"
        :text="description"
      />

      <div class="flex w-full flex-col items-start gap-6">
        <div class="relative z-20 flex w-full flex-col gap-1.5">
          <label class="text-sm font-medium leading-5 text-[#667085] dark:text-[#9e9589]">
            {{ reasonLabel }}
          </label>
          <UnifiedSelect
            :model-value="selectedReason"
            :options="reasonOptions"
            :placeholder="reasonPlaceholder"
            variant="cprDecline"
            name="cpr-decline-reason"
            dropdown-max-height="max-h-none"
            button-class="!rounded-none !rounded-t-[2px] md:!rounded-none md:!rounded-t-[2px] !border-black dark:!border-[#181a1b]"
            @update:model-value="onReasonUpdate"
          />
        </div>

        <DashboardTextInput
          v-model="details"
          :label-text="detailsLabel"
          show-label
          type="textarea"
          text-area-rows="5"
          :placeholder="detailsPlaceholder"
          wrapper-class="!h-auto !min-h-[6.5rem] !items-start !py-2"
        />
      </div>
    </div>

    <div class="flex items-center">
      <DashboardPrimaryButton
        theme="cprWaitPopupConfirm"
        :text="confirmText"
        :wrapper-overrides="btnWrappers"
        @click="emit('decline', { reason: selectedReason, details })"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const props = defineProps({
  title: {
    type: String,
    default: 'Decline custom order form',
  },
  description: {
    type: String,
    default:
      'Please provide reasons for canceling this custom request. Our team will review your request and cancel your order on a case-by-case basis.',
  },
  reasonLabel: {
    type: String,
    default: 'Decline reason',
  },
  reasonPlaceholder: {
    type: String,
    default: 'Please select',
  },
  reasonOptions: {
    type: Array,
    default: () => [
      { value: 'unacceptable', label: 'Unacceptable Content Request(s)' },
      { value: 'delivery', label: 'Unable To Meet Delivery Request' },
      { value: 'negotiation', label: 'Unsuccessful Negotiation' },
      { value: 'other', label: 'Other Reasons' },
    ],
  },
  modelValue: {
    type: String,
    default: '',
  },
  detailsLabel: {
    type: String,
    default: 'Description (Optional)',
  },
  detailsPlaceholder: {
    type: String,
    default: 'Describe what you what to report in details...',
  },
  detailsModelValue: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: 'Decline Order',
  },
  closeIcon: {
    type: String,
    default: '/dev/cdn/custom-request/x-close.svg',
  },
  closeAriaLabel: {
    type: String,
    default: 'Close',
  },
});

const emit = defineEmits([
  'close',
  'decline',
  'update:modelValue',
  'update:detailsModelValue',
]);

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
