<template>
  <!-- Shared icon + label + value field (Order Summary / Payment / Tracking) -->
  <div data-component="cpr-icon-label" class="flex w-full min-w-0 items-start gap-2">
    <img
      v-if="icon"
      :src="icon"
      alt=""
      class="size-4 shrink-0"
      :class="iconClass"
    />
    <div class="flex min-w-0 flex-1 flex-col" :class="contentGapClass">
      <div class="flex w-full flex-col gap-1">
        <p
          v-if="label"
          class="w-full text-xs leading-[18px] text-[#667085] dark:text-[#98A2B3]"
        >
          {{ label }}
        </p>
        <div class="flex w-full min-w-0 items-center justify-between gap-2">
          <div class="min-w-0 flex-1">
            <slot />
          </div>
          <div v-if="$slots.action" class="shrink-0">
            <slot name="action" />
          </div>
        </div>
      </div>
      <slot name="card" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  icon: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  /** Extra gap when a request card sits under the user row */
  dense: {
    type: Boolean,
    default: false,
  },
  /** e.g. clips blue / kinks coral filter on outlined icons */
  iconClass: {
    type: String,
    default: '',
  },
});

const contentGapClass = computed(() => (props.dense ? 'gap-2' : 'gap-1'));
</script>
