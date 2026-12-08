<template>
  <!-- Edit Requirements and price popup UI only (Figma 14:179949) -->
  <div data-component="edit-requirements-and-price-popup"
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
          :text="title || t('customRequest.copy.p588')"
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
          font-color="text-[#0C111D] dark:text-[#dbd8d3]"
          layout-class="w-full leading-6"
          :text="description || t('customRequest.copy.p589')"
        />

        <RadioGroup
          v-model="selectedDuration"
          name="cpr-extend-duration"
          theme="cpr"
          :options="resolvedDurationOptions"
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
            :text="deadlineLabel || t('customRequest.copy.p590')"
          />
          <Paragraph
            no-wrap
            font-size="text-xl"
            font-weight="font-semibold"
            font-color="text-[#0C111D] dark:text-[#dbd8d3]"
            layout-class="shrink-0 text-right leading-[30px]"
            :text="deadlineValue || t('customRequest.copy.p591')"
          />
        </div>
      </div>

      <!-- Note to Mangoes — full-border textarea -->
      <DashboardTextInput
        v-model="note"
        :label-text="t('customRequest.copy.p582')"
        show-label
        optional-label
        :optional-label-text="t('customRequest.copy.p583')"
        type="textarea"
        text-area-rows="2"
        :placeholder="t('customRequest.copy.p584')"
        :add-attributes="{ maxlength: maxNoteLength }"
        :description="noteCountText"
        description-class="!mt-1.5 !w-full !text-right !text-sm !leading-5 !text-[#475467] !opacity-100 dark:!text-[#b1aba0]"
        wrapper-class="!h-auto !min-h-[5.5rem] !items-start !rounded-[2px] !border !border-[#eaecf0] !bg-[rgba(255,255,255,0.5)] !shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] dark:!border-[#3b4043] dark:!bg-[#181a1b]/50"
      />
    </div>

    <div
      class="filter drop-shadow-[3px_3px_0px_#000000] group hover:drop-shadow-[3px_3px_0px_#07F468]"
    >
      <DashboardPrimaryButton data-action="send"
        theme="cprSendRequest"
        :text="confirmText || t('customRequest.copy.p121')"
        :right-icon="sendIcon || iconSrc.send"
        :wrapper-overrides="btnWrappers"
        @click="emit('send', { duration: selectedDuration, note })"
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
import RadioGroup from '@/components/forms/radio/dashboard/RadioGroup.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({
  send: 'send-01.svg',
  close: 'x-close-popup.svg',
});

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  durationOptions: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: String,
    default: '4w',
  },
  deadlineLabel: {
    type: String,
    default: '',
  },
  deadlineValue: {
    type: String,
    default: '',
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
    default: '',
  },
  sendIcon: {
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

const emit = defineEmits(['close', 'send', 'update:modelValue', 'update:noteModelValue']);

const resolvedDurationOptions = computed(() => (
  props.durationOptions.length
    ? props.durationOptions
    : [
        { value: '4w', label: t('customRequest.copy.p379') },
        { value: '3w', label: t('customRequest.copy.p592') },
        { value: '1w', label: t('customRequest.copy.p382') },
        { value: '3d', label: t('customRequest.copy.p593') },
      ]
));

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
