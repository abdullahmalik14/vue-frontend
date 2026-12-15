<template>
  <div data-component="cpr-order-status-banner" :class="shellClass">
    <div class="flex flex-col gap-1 md:gap-4">
      <Heading
        tag="h1"
        theme="custom"
        no-wrap
        :text="title"
        :add-class="titleClass"
      />

      <div
        v-if="description || descriptionExtra"
        class="flex flex-col "
      >
        <Paragraph
          v-if="description"
          theme="custom"
          no-wrap
          :text="description"
          add-class="text-sm text-[#0C111D] md:text-base dark:text-[#dbd8d3]"
        />
        <Paragraph
          v-if="descriptionExtra"
          theme="custom"
          no-wrap
          :text="descriptionExtra"
          add-class="text-sm text-[#0C111D] md:text-base dark:text-[#dbd8d3]"
        />
      </div>
    </div>

    <div
      v-if="showPrimaryAction || showSecondaryAction"
      :class="actionsClass"
    >
      <div
        v-if="showPrimaryAction"
        class="w-max pointer-events-none filter drop-shadow-[4px_3px_0px_#000000] has-[button:hover]:drop-shadow-[4px_3px_0px_#07F468]"
        :class="primaryGrowClass"
      >
        <DashboardPrimaryButton data-action="primary-action"
          :theme="primaryActionTheme || 'cprStatusPrimary'"
          :text="primaryActionText"
          :left-icon="primaryActionIcon || iconSrc.primary"
          :custom-class="primaryButtonClass"
          @click="$emit('primary-action')"
        />
      </div>

      <div
        v-if="showSecondaryAction && secondaryActionTheme === 'cprStatusInverse'"
        class="w-max pointer-events-none filter drop-shadow-[2px_3px_0px_#07F468] has-[button:hover]:drop-shadow-[2px_3px_0px_#000000]"
        :class="secondaryGrowClass"
      >
        <DashboardPrimaryButton data-action="secondary-action"
          theme="cprStatusInverse"
          :text="secondaryActionText"
          :left-icon="secondaryActionIcon || iconSrc.secondary"
          :custom-class="secondaryButtonClass"
          @click="$emit('secondary-action')"
        />
      </div>

      <DashboardPrimaryButton data-action="secondary-action"
        v-else-if="showSecondaryAction"
        theme="cprStatusBeside"
        :text="secondaryActionText"
        :left-icon="secondaryActionIcon || iconSrc.secondary"
        @click="$emit('secondary-action')"
      />
    </div>

    <CprOrderStatusSteps
      v-if="showSteps"
      :flow="flow"
      :steps="normalizedSteps"
      :filled-count="filledCount"
      :active-step="activeStep"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCprSrcMap } from './cprAssets.js';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import CprOrderStatusSteps from './CprOrderStatusSteps.vue';

const iconSrc = useCprSrcMap({
  primary: 'tracking-location.svg',
  secondary: 'clock-plus.svg',
});

const props = defineProps({
  /** Product flow. Controls banner colors. */
  flow: {
    type: String,
    default: 'kinks',
    validator: (value) => ['kinks', 'clips'].includes(value),
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  descriptionExtra: {
    type: String,
    default: '',
  },
  showSteps: {
    type: Boolean,
    default: true,
  },
  steps: {
    type: Array,
    default: () => [],
  },
  filledCount: {
    type: Number,
    default: 0,
  },
  activeStep: {
    type: Number,
    default: 0,
  },
  /** Same pattern as showSteps — true where the green action button appears. */
  showPrimaryAction: {
    type: Boolean,
    default: false,
  },
  primaryActionText: {
    type: String,
    default: '',
  },
  primaryActionIcon: {
    type: String,
    default: '',
  },
  /** Demo page stays on cprStatusPrimary. Live order card may pass cprAddTracking. */
  primaryActionTheme: {
    type: String,
    default: 'cprStatusPrimary',
  },
  showSecondaryAction: {
    type: Boolean,
    default: false,
  },
  secondaryActionText: {
    type: String,
    default: '',
  },
  secondaryActionIcon: {
    type: String,
    default: '',
  },
  /**
   * cprStatusInverse = black slanted button against the green one
   * cprStatusBeside = plain text link beside the green button
   */
  secondaryActionTheme: {
    type: String,
    default: 'cprStatusBeside',
    validator: (value) => ['cprStatusInverse', 'cprStatusBeside'].includes(value),
  },
});

defineEmits(['primary-action', 'secondary-action']);

const shellClass = computed(() => {
  if (props.flow === 'clips') {
    return 'flex w-full flex-col gap-3 px-2 py-3 [background:linear-gradient(180deg,#D8F4FF_0%,#C5FFF1_100%)] md:gap-6 md:px-4 md:py-6';
  }
  return 'flex w-full flex-col gap-3 px-2 py-3 [background:linear-gradient(180deg,#F5F5DC_0%,#FFE7D5_100%)] md:gap-6 md:px-4 md:py-6';
});

const titleClass = computed(() => {
  if (props.flow === 'clips') {
    return 'text-lg font-semibold text-[#3320C6] md:text-2xl dark:text-[#5B49E2]';
  }
  return 'text-lg font-semibold text-[#FF6C5A] md:text-2xl dark:text-[#FF6B59]';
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

const actionsClass = computed(() => {
  if (props.showSecondaryAction && props.secondaryActionTheme === 'cprStatusBeside') {
    return 'flex items-center gap-4';
  }
  return 'flex';
});

const primaryGrowClass = computed(() =>
  props.showSecondaryAction && props.secondaryActionTheme === 'cprStatusInverse'
    ? 'flex-grow md:flex-[unset]'
    : '',
);

const secondaryGrowClass = computed(() =>
  props.showSecondaryAction && props.secondaryActionTheme === 'cprStatusInverse'
    ? 'flex-grow md:flex-[unset]'
    : '',
);

const primaryButtonClass = computed(() =>
  props.showSecondaryAction && props.secondaryActionTheme === 'cprStatusInverse'
    ? '!w-full md:!w-max'
    : '',
);

const secondaryButtonClass = computed(() =>
  props.showSecondaryAction && props.secondaryActionTheme === 'cprStatusInverse'
    ? '!w-full md:!w-max'
    : '',
);
</script>
