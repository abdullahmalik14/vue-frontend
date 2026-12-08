<template>
  <div data-component="cpr-order-status-steps" class="flex w-full">
    <div
      v-for="(step, index) in normalizedSteps"
      :key="`${step.label}-${index}`"
      class="group/status-bar flex flex-1 flex-col gap-2"
      :class="{
        filled: isFilled(index),
        active: isActive(index),
      }"
    >
      <div :class="barClass" />

      <div class="flex flex-col items-center md:gap-0.5">
        <h4 :class="labelClass">
          {{ step.label }}
        </h4>

        <div
          v-if="step.hint"
          class="relative flex h-4 items-center justify-center md:h-[1.125rem]"
        >
          <span :class="hintClass(index, step)">
            {{ step.hint }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  /** Product flow colors. kinks = coral/orange, clips = indigo/blue. */
  flow: {
    type: String,
    default: 'kinks',
    validator: (value) => ['kinks', 'clips'].includes(value),
  },
  /** Step labels. Each item can be a string or { label, hint }. */
  steps: {
    type: Array,
    required: true,
  },
  /** 1-based index of the furthest filled step. 0 hides progress fill. */
  filledCount: {
    type: Number,
    default: 0,
  },
  /** 1-based index of the active step. Use 0 when nothing is active. */
  activeStep: {
    type: Number,
    default: 0,
  },
});

const normalizedSteps = computed(() =>
  (props.steps || []).map((step) => {
    if (typeof step === 'string') return { label: step, hint: '' };
    return {
      label: step?.label || '',
      hint: step?.hint || '',
    };
  }),
);

const theme = computed(() => {
  if (props.flow === 'clips') {
    return {
      bar: 'w-full h-[0.4375rem] bg-white group-[.filled]/status-bar:bg-[#3320C6] group-[.active]/status-bar:!bg-[#FF0004] dark:bg-[#181a1b] dark:group-[.filled]/status-bar:bg-[#2A1AA3] dark:group-[.active]/status-bar:!bg-[#CC0003]',
      label:
        'text-xs leading-normal text-center text-[#0061E8] group-[.filled]/status-bar:font-semibold group-[.filled]/status-bar:text-[#3320C6] group-[.active]/status-bar:!text-[#FF0004] dark:text-[#5AB0FF] dark:group-[.filled]/status-bar:text-[#5B49E2] dark:group-[.active]/status-bar:!text-[#FF1A1E]',
      hint: 'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#2C0DA7] md:leading-[1.125rem] dark:text-[#7A5CF2]',
      hintActive:
        'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#FF0004] md:leading-[1.125rem] dark:text-[#FF1A1E]',
      hintPayment:
        'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#2C0DA7] md:leading-[1.125rem] dark:text-[#FF1A76]',
    };
  }

  return {
    bar: 'w-full h-[0.4375rem] bg-white group-[.filled]/status-bar:bg-[#FFBB54] group-[.active]/status-bar:!bg-[#FF0004] dark:bg-[#181a1b] dark:group-[.filled]/status-bar:bg-[#995C00] dark:group-[.active]/status-bar:!bg-[#CC0003]',
    label:
      'text-xs leading-normal text-center text-[#FF6C5A] group-[.filled]/status-bar:font-semibold group-[.active]/status-bar:text-[#FF0004] dark:text-[#FF6B59] dark:group-[.active]/status-bar:text-[#FF1A1E]',
    hint: 'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#FF6C5A] md:leading-[1.125rem] dark:text-[#FF6B59]',
    hintActive:
      'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#FF0004] md:leading-[1.125rem] dark:text-[#FF1A1E]',
    hintPayment:
      'absolute text-[0.625rem] leading-4 whitespace-nowrap text-[#FF0066] md:leading-[1.125rem] dark:text-[#FF1A76]',
  };
});

const barClass = computed(() => theme.value.bar);
const labelClass = computed(() => theme.value.label);

function isFilled(index) {
  return index + 1 <= props.filledCount;
}

function isActive(index) {
  return props.activeStep > 0 && index + 1 === props.activeStep;
}

function hintClass(index, step) {
  if (isActive(index)) return theme.value.hintActive;
  if (String(step.label || '').toLowerCase().includes('payment')) {
    return theme.value.hintPayment;
  }
  return theme.value.hint;
}
</script>
