<template>
  <!-- Edit Requirements and price popup UI only (Figma 14:179949) -->
  <div
    class="flex w-full max-w-[575px] flex-col items-end gap-6 bg-[rgba(255,255,255,0.9)] p-6 backdrop-blur-[10px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-6">
      <!-- Title + close -->
      <div class="flex w-full items-start justify-between gap-3">
        <Heading
          tag="h2"
          theme="custom"
          no-wrap
          add-class="min-w-0 flex-1 text-lg font-semibold leading-7 text-[#0C111D] dark:text-[#dbd8d3]"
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
          font-color="text-[#0C111D] dark:text-[#dbd8d3]"
          layout-class="w-full leading-6"
          :text="description"
        />

        <RadioGroup
          v-model="selectedDuration"
          name="cpr-extend-duration"
          theme="cpr"
          :options="durationOptions"
          options-class="flex flex-col gap-4"
        />

        <div
          class="flex w-full items-end justify-end gap-[5px] border-t border-[#D0D5DD] pt-2 dark:border-[#3b4043]"
        >
          <Paragraph
            no-wrap
            font-size="text-xl"
            font-weight="font-medium"
            font-color="text-[#0C111D] dark:text-[#dbd8d3]"
            layout-class="min-w-0 flex-1 leading-[30px]"
            :text="deadlineLabel"
          />
          <Paragraph
            no-wrap
            font-size="text-xl"
            font-weight="font-semibold"
            font-color="text-[#0C111D] dark:text-[#dbd8d3]"
            layout-class="shrink-0 text-right leading-[30px]"
            :text="deadlineValue"
          />
        </div>
      </div>

      <!-- Note to Mangoes — full-border textarea -->
      <DashboardTextInput
        v-model="note"
        label-text="Note to Mangoes"
        show-label
        optional-label
        optional-label-text="Optional"
        type="textarea"
        text-area-rows="2"
        placeholder="Write your message to @mangoes"
        :add-attributes="{ maxlength: maxNoteLength }"
        :description="noteCountText"
        description-class="!mt-1.5 !w-full !text-right !text-sm !leading-5 !text-[#475467] !opacity-100 dark:!text-[#b1aba0]"
        wrapper-class="!h-auto !min-h-[5.5rem] !items-start !rounded-[2px] !border !border-[#EAECF0] !bg-[rgba(255,255,255,0.5)] !shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] dark:!border-[#3b4043] dark:!bg-[#181a1b]/50"
      />
    </div>

    <div
      class="filter drop-shadow-[3px_3px_0px_#000000] group hover:drop-shadow-[3px_3px_0px_#07F468]"
    >
      <DashboardPrimaryButton
        theme="cprSendRequest"
        :text="confirmText"
        :right-icon="sendIcon"
        :wrapper-overrides="btnWrappers"
        @click="emit('send', { duration: selectedDuration, note })"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import RadioGroup from '@/components/forms/radio/dashboard/RadioGroup.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const props = defineProps({
  title: {
    type: String,
    default: 'How long do you want to extend your order for?',
  },
  description: {
    type: String,
    default:
      'You can only request a Delivery Extension once per order. Your fan can choose to Accept or Decline your request.',
  },
  durationOptions: {
    type: Array,
    default: () => [
      { value: '4w', label: '4 weeks' },
      { value: '3w', label: '3 weeks' },
      { value: '1w', label: '1 week' },
      { value: '3d', label: '3 days' },
    ],
  },
  modelValue: {
    type: String,
    default: '4w',
  },
  deadlineLabel: {
    type: String,
    default: 'New deadline',
  },
  deadlineValue: {
    type: String,
    default: '30 Dec, 2024',
  },
  noteModelValue: {
    type: String,
    default: '',
  },
  maxNoteLength: {
    type: Number,
    default: 200,
  },
  confirmText: {
    type: String,
    default: 'SEND REQUEST',
  },
  sendIcon: {
    type: String,
    default: '/dev/cdn/custom-request/send-01.svg',
  },
  closeIcon: {
    type: String,
    default: '/dev/cdn/custom-request/x-close-popup.svg',
  },
  closeAriaLabel: {
    type: String,
    default: 'Close',
  },
});

const emit = defineEmits(['close', 'send', 'update:modelValue', 'update:noteModelValue']);

const selectedDuration = ref(props.modelValue);
const note = ref(props.noteModelValue);

watch(
  () => props.modelValue,
  (val) => {
    selectedDuration.value = val;
  },
);

watch(selectedDuration, (val) => {
  emit('update:modelValue', val);
});

watch(
  () => props.noteModelValue,
  (val) => {
    note.value = val;
  },
);

watch(note, (val) => {
  emit('update:noteModelValue', val);
});

const noteCountText = computed(
  () => `${String(note.value ?? '').length}/${props.maxNoteLength}`,
);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
