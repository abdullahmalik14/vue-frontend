<template>
  <div data-component="cpr-order-summary-user" class="flex min-w-0 flex-wrap items-center gap-1 sm:gap-2">
    <div class="flex min-w-0 items-center gap-2">
      <img
        v-if="avatar"
        :src="avatar"
        alt=""
        class="size-6 shrink-0 rounded-full object-cover"
      />
      <div class="flex min-w-0 items-center gap-1">
        <p
          class="truncate font-medium text-[#0C111D] dark:text-[#e8e6e3]"
          :class="nameClass"
        >
          {{ name }}
        </p>
        <img
          v-if="verified"
          :src="verifiedIcon || iconSrc.verified"
          alt=""
          class="size-2.5 shrink-0"
        />
      </div>
    </div>
    <p
      v-if="email"
      class="min-w-0 truncate text-xs leading-[18px]"
      :class="emailClass"
    >
      {{ email }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCprSrcMap } from './cprAssets.js';

const iconSrc = useCprSrcMap({ verified: 'verified-tick.svg' });

const props = defineProps({
  avatar: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    default: '',
  },
  verified: {
    type: Boolean,
    default: false,
  },
  verifiedIcon: {
    type: String,
    default: '',
  },
  /** denser name style used on the "To" summary variant */
  compact: {
    type: Boolean,
    default: false,
  },
});

const nameClass = computed(() =>
  props.compact
    ? 'text-xs leading-[18px]'
    : 'text-sm leading-5',
);

const emailClass = computed(() =>
  props.compact
    ? 'text-[#98A2B3] dark:text-[#766d61]'
    : 'text-[#667085] dark:text-[#98A2B3]',
);
</script>
