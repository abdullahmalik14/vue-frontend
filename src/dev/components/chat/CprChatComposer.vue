<template>
  <!-- CPR reply bar — Figma feed 14:185290 (empty), 14:185295 (focused, send off), 14:185293–294 (text), 14:185292 (multiline), 14:185291 (attachment) -->
  <div
    class="border-y border-gray-300 bg-white/50 px-6 py-4 dark:border-[#3b4043] dark:bg-[#181a1b]/50"
    :class="toolbarVisible ? 'flex flex-col items-end justify-center gap-2.5' : 'flex items-center justify-end gap-2.5'"
  >
    <div
      class="flex min-w-0 gap-2.5"
      :class="toolbarVisible ? 'w-full flex-col items-start' : 'flex-1 items-center'"
    >
      <div class="flex w-full min-w-0 items-center gap-2.5">
        <div
          v-if="avatar"
          class="flex w-10 shrink-0 items-center justify-center"
        >
          <img
            :src="avatar"
            alt=""
            class="h-9 w-[35px] object-contain"
          />
        </div>
        <textarea
          ref="inputRef"
          :value="modelValue"
          rows="1"
          :placeholder="placeholder"
          class="max-h-24 min-h-6 w-full min-w-0 flex-1 resize-none overflow-hidden bg-transparent text-base font-normal leading-6 tracking-[0.16px] text-[#0C111D] outline-none placeholder:text-[#667085] dark:text-[#dbd8d3] dark:placeholder:text-[#9e9589]"
          @focus="focused = true"
          @blur="focused = false"
          @input="onInput"
        />
        <div
          v-if="!toolbarVisible"
          class="flex shrink-0 items-center gap-2.5"
        >
          <button
            type="button"
            class="border-0 bg-transparent p-0"
            aria-label="Emoji"
            @click="emit('emoji')"
          >
            <img :src="activeEmojiIcon" alt="" class="size-6 object-contain" />
          </button>
          <button
            type="button"
            class="border-0 bg-transparent p-0"
            aria-label="Attach image"
            @click="emit('attach')"
          >
            <img :src="activeImageIcon" alt="" class="size-6 object-contain" />
          </button>
        </div>
      </div>

      <div
        v-if="attachment"
        class="flex h-[137px] w-full items-center pl-[50px]"
      >
        <div class="relative h-[137px] w-[261px] max-w-full overflow-hidden shadow-[0_0_10px_-34px_rgba(0,0,0,0.1)]">
          <img :src="attachment" alt="" class="size-full object-cover" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/70" />
          <button
            type="button"
            class="absolute bottom-2 right-2 size-4 border-0 bg-transparent p-0"
            aria-label="Expand attachment"
            @click="emit('expand')"
          >
            <img
              :src="maximizeIcon"
              alt=""
              class="pointer-events-none absolute inset-[-43.75%] max-w-none"
            />
          </button>
          <button
            type="button"
            class="absolute right-0 top-0 flex size-6 items-center justify-center border-0 bg-[#FF4848] p-1"
            aria-label="Remove attachment"
            @click="emit('remove-attachment')"
          >
            <img :src="trashIcon" alt="" class="size-5 object-contain" />
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="toolbarVisible"
      class="flex w-full items-center justify-between"
    >
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          class="border-0 bg-transparent p-0"
          aria-label="Emoji"
          @click="emit('emoji')"
        >
          <img :src="activeEmojiIcon" alt="" class="size-6 object-contain" />
        </button>
        <button
          type="button"
          class="border-0 bg-transparent p-0"
          aria-label="Attach image"
          @click="emit('attach')"
        >
          <img :src="activeImageIcon" alt="" class="size-6 object-contain" />
        </button>
      </div>
      <button
        type="button"
        class="inline-flex h-9 min-w-[85px] items-center justify-center p-2"
        :class="canSend ? (accent === 'orange' ? 'bg-[#FF4405]' : 'bg-[#3320C6]') : 'bg-black/20'"
        :disabled="!canSend"
        aria-label="Send"
        @click="emit('send')"
      >
        <img
          :src="canSend ? sendIcon : sendMutedIcon"
          alt=""
          class="size-5 object-contain"
        />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Write a reply...',
  },
  avatar: {
    type: String,
    default: '',
  },
  /** Image preview URL. Shows the 261×137 frame and enables send. */
  attachment: {
    type: String,
    default: '',
  },
  /** Keep the lower toolbar visible with the disabled gray send (Figma 14:185295). */
  toolbar: {
    type: Boolean,
    default: false,
  },
  /** purple = creator send #3320C6 (14:185293). orange = fan send #FF4405 (14:185294). */
  accent: {
    type: String,
    default: 'purple',
  },
  emojiIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-face-smile.svg',
  },
  imageIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-image-03.svg',
  },
  sendIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-send-03.svg',
  },
  sendMutedIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-send-03-muted.svg',
  },
  trashIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-trash-03.svg',
  },
  maximizeIcon: {
    type: String,
    default: '/dev/cdn/custom-request/chat-maximize-02.svg',
  },
});

const emit = defineEmits(['update:modelValue', 'send', 'emoji', 'attach', 'expand', 'remove-attachment']);

const inputRef = ref(null);
const focused = ref(false);

const canSend = computed(() => Boolean(props.modelValue.trim() || props.attachment));
const toolbarVisible = computed(() => props.toolbar || focused.value || canSend.value);
const activeEmojiIcon = computed(() => (
  props.accent === 'orange'
    ? '/dev/cdn/custom-request/chat-face-smile-orange.svg'
    : props.emojiIcon
));
const activeImageIcon = computed(() => (
  props.accent === 'orange'
    ? '/dev/cdn/custom-request/chat-image-03-orange.svg'
    : props.imageIcon
));

function resize() {
  const el = inputRef.value;
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
}

function onInput(event) {
  resize();
  emit('update:modelValue', event.target.value);
}

watch(() => props.modelValue, () => nextTick(resize));
onMounted(resize);
</script>
