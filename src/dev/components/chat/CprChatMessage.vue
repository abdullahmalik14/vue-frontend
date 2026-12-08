<template>
  <!-- CPR order chat bubble group — incoming (Figma 14:185696 / 734) or outgoing (14:185706 / 746) -->
  <div data-component="cpr-chat-message"
    class="flex w-full flex-col gap-2"
    :class="outgoing ? 'items-end' : 'items-start'"
  >
    <div
      v-if="!outgoing"
      class="flex items-center gap-2"
    >
      <img
        v-if="avatar"
        :src="avatar"
        alt=""
        class="size-6 shrink-0 object-contain"
      />
      <span class="truncate text-xs font-medium leading-[18px] text-[#344054] dark:text-[#bdb8af]">
        {{ name }}
      </span>
      <span
        v-if="subscriber"
        class="inline-flex shrink-0 items-center gap-1"
      >
        <img
          :src="subscriberIcon || subscriberFallback"
          alt=""
          class="size-3 shrink-0 object-contain"
        />
        <span class="text-[10px] font-semibold leading-[18px] text-[#fb5ba2]">
          SUBSCRIBER
        </span>
      </span>
      <span class="shrink-0 text-xs leading-[18px] text-[#667085] dark:text-[#9e9589]">
        {{ time }}
      </span>
    </div>

    <div
      class="flex w-full flex-col gap-2.5"
      :class="outgoing ? 'items-end' : 'items-start'"
    >
      <div
        v-for="(text, index) in texts"
        :key="index"
        class="w-max max-w-[400px] min-w-[80px] p-3 text-base leading-normal tracking-[0.04px] text-[#0C111D]"
        :class="outgoing
          ? 'rounded-bl-[25px] rounded-tl-[25px] rounded-tr-[25px] bg-[#FCFCFD] shadow-[0_0_9px_rgba(88,85,249,0.1)] backdrop-blur-[5px] dark:bg-[#1E2022] dark:text-[#dbd8d3]'
          : 'rounded-br-[25px] rounded-bl-[25px] rounded-tr-[25px] bg-[#07F468]'"
      >
        {{ text }}
      </div>
    </div>

    <div
      v-if="outgoing"
      class="flex items-center gap-2 py-1"
    >
      <span class="text-xs font-medium leading-[18px] text-[#344054] dark:text-[#bdb8af]">
        {{ name || 'You' }}
      </span>
      <span class="text-xs leading-[18px] text-[#667085] dark:text-[#9e9589]">
        {{ time }}
      </span>
      <img
        v-if="avatar"
        :src="avatar"
        alt=""
        class="size-6 shrink-0 object-contain"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAssetUrl } from '@/composables/useAssetUrl.js';

const props = defineProps({
  /** Incoming = other party (left, green). Outgoing = you (right, white). */
  side: {
    type: String,
    default: 'incoming',
    validator: (value) => ['incoming', 'outgoing'].includes(value),
  },
  /** One or more bubble strings in the same group */
  texts: {
    type: Array,
    required: true,
  },
  name: {
    type: String,
    default: '',
  },
  time: {
    type: String,
    default: '',
  },
  avatar: {
    type: String,
    default: '',
  },
  subscriber: {
    type: Boolean,
    default: false,
  },
  subscriberIcon: {
    type: String,
    default: '',
  },
});

const subscriberFallback = useAssetUrl('plan.icon.logoBg').url;
const outgoing = computed(() => props.side === 'outgoing');
</script>
