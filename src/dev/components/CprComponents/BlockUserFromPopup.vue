<template>
  <!-- Block @user from options (Figma 14:199612) — UI only -->
  <div
    class="flex w-full max-w-[512px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full items-start justify-between gap-2">
      <p
        class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <button
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none"
        :aria-label="closeAriaLabel"
        @click="emit('close')"
      >
        <img :src="assets.close" alt="" class="size-6 object-contain" />
      </button>
    </div>

    <div class="flex w-full flex-col gap-4">
      <button
        type="button"
        class="flex w-full min-w-0 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left outline-none"
        @click="onSelectAllClick"
      >
        <span
          class="relative inline-flex shrink-0 items-center justify-center"
          aria-hidden="true"
        >
          <span
            class="relative box-border flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-solid"
            :class="selectAllBoxClass"
          >
            <img
              v-if="selectAllIndeterminate"
              :src="assets.minus"
              alt=""
              class="size-2.5 object-contain"
            />
            <svg
              v-else-if="selectAllChecked"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              class="size-2.5"
            >
              <path
                d="M3.5 8.25L6.75 11.5L12.5 4.5"
                stroke="#07F468"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </span>
        <span
          class="min-w-0 text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]"
        >
          Select all
        </span>
      </button>

      <CheckboxGroup
        v-for="option in blockOptions"
        :key="option.id"
        v-model="selection[option.id]"
        theme="cprBlockUserFrom"
        :label="option.label"
        label-class="text-sm font-normal leading-5 text-[#0C111D] dark:text-[#dbd8d3]"
        wrapper-class="flex w-full items-center gap-2"
        custom-check-mark
        tick-stroke="#07F468"
      />
    </div>

    <DashboardPrimaryButton
      theme="cprBlockUserFromSave"
      text="SAVE"
      :left-icon="hasSelection ? assets.saveCheck : assets.saveCheckDisabled"
      :disabled="!hasSelection"
      custom-class="!w-full !min-w-0 !max-w-none"
      :wrapper-overrides="btnWrappers"
      @click="emit('save', { ...selection })"
    />
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'Block @Mangoes4eva from:',
  },
  closeAriaLabel: {
    type: String,
    default: 'Close',
  },
});

const emit = defineEmits(['close', 'save']);

const cdn = '/dev/cdn/custom-request';

const assets = {
  close: `${cdn}/block-from-close-x.svg`,
  minus: `${cdn}/block-from-minus.svg`,
  saveCheck: `${cdn}/check-circle-broken.svg`,
  saveCheckDisabled: `${cdn}/block-from-save-check-disabled.svg`,
};

const blockOptions = [
  { id: 'follow', label: 'Follow or subscribe to your profile' },
  { id: 'viewProfile', label: 'View Your Profile' },
  { id: 'purchase', label: 'Make a purchase' },
  { id: 'community', label: 'Join your community' },
  { id: 'messages', label: 'Send you direct messages, custom requests' },
  { id: 'livestream', label: 'Watch your live stream' },
];

const selection = reactive(
  Object.fromEntries(blockOptions.map((o) => [o.id, false])),
);

const hasSelection = computed(() =>
  blockOptions.some((o) => selection[o.id]),
);

const selectAllChecked = computed(() =>
  blockOptions.every((o) => selection[o.id]),
);

const selectAllIndeterminate = computed(
  () => hasSelection.value && !selectAllChecked.value,
);

const selectAllBoxClass = computed(() => {
  if (selectAllChecked.value || selectAllIndeterminate.value) {
    return 'border-black bg-black';
  }
  return 'border-[#D0D5DD] bg-[#D0D5DD]';
});

function onSelectAllClick() {
  const next = !selectAllChecked.value;
  blockOptions.forEach((o) => {
    selection[o.id] = next;
  });
}

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>