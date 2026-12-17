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
        v-if="image"
        class="relative h-[137px] w-[261px] max-w-full overflow-hidden shadow-[0_0_10px_-34px_rgba(0,0,0,0.1)]"
      >
        <img :src="image" alt="" class="size-full object-cover" />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/70" />
      </div>
      <div
        v-for="(text, index) in texts"
        :key="index"
        class="w-max max-w-[400px] min-w-[80px] p-3 text-base leading-normal tracking-[0.04px]"
        :class="bubbleClass"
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
    default: () => [],
  },
  /** Optional attached image URL (composer send / Figma 14:185402) */
  image: {
    type: String,
    default: '',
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
  /** default | alert (#FF4405) | moderator (#FF0066) — Figma 14:180330 */
  tone: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'alert', 'moderator'].includes(value),
  },
});

const subscriberFallback = useAssetUrl('plan.icon.logoBg').url;
const outgoing = computed(() => props.side === 'outgoing');

const bubbleClass = computed(() => {
  if (props.tone === 'alert') {
    return 'rounded-br-[25px] rounded-bl-[25px] rounded-tr-[25px] bg-[#FF4405] text-white';
  }
  if (props.tone === 'moderator') {
    return 'rounded-br-[25px] rounded-bl-[25px] rounded-tr-[25px] bg-[#FF0066] text-white';
  }
  if (outgoing.value) {
    return 'rounded-bl-[25px] rounded-tl-[25px] rounded-tr-[25px] bg-[#FCFCFD] text-[#0C111D] shadow-[0_0_9px_rgba(88,85,249,0.1)] backdrop-blur-[5px] dark:bg-[#1E2022] dark:text-[#dbd8d3]';
  }
  return 'rounded-br-[25px] rounded-bl-[25px] rounded-tr-[25px] bg-[#07F468] text-[#0C111D]';
});
</script>
