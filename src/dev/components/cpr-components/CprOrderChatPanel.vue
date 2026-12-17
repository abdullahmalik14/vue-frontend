<template>
  <!-- Order chat / dispute / escalated — Figma 14:180080 / 14:180193 / 14:180330 -->
  <div
    data-component="cpr-order-chat-panel"
    class="flex min-h-0 w-full flex-1 flex-col bg-gradient-to-b from-[#F5F5F5] to-[#E5E5E5] dark:from-[#0C111D] dark:to-[#181a1b]"
  >
    <NotificationCard
      v-if="isEscalated"
      variant="warning"
      :title="t('customRequest.copy.p324')"
      title-class="font-normal leading-5 text-black [text-shadow:0_0_10px_rgba(0,0,0,0.1)]"
      :icon="icons.warning"
      :closable="true"
      class="shrink-0"
    />

    <!-- Resolved banner — Figma 14:180248 / 14:180259 -->
    <NotificationCard
      v-if="isResolved"
      variant="success-teal"
      :title="t('customRequest.copy.p325')"
      title-class="font-normal leading-5 text-black [text-shadow:0_0_10px_rgba(0,0,0,0.1)]"
      :icon="icons.resolved"
      :closable="true"
      class="shrink-0"
    />

    <div class="flex w-full shrink-0 flex-col px-4 py-2 drop-shadow-[0px_0px_5px_rgba(0,0,0,0.1)]">
      <button
        type="button"
        class="inline-flex w-fit items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium leading-[18px] text-[#344054] dark:text-[#bdb8af]"
        @click="emit('back')"
      >
        <img :src="icons.back" alt="" class="size-4 object-contain" />
        {{ backLabel }}
      </button>
    </div>

    <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <template v-for="(item, index) in feed" :key="`${item.type}-${index}`">
        <p
          v-if="item.type === 'date'"
          class="w-full text-center text-xs font-medium leading-6 tracking-[0.06px] text-[#344054] dark:text-[#dbd8d3]"
        >
          {{ item.label }}
        </p>
        <p
          v-else-if="item.type === 'notice'"
          class="w-full text-center text-sm font-medium leading-5 text-[#F24822]"
        >
          {{ item.label }}
        </p>
        <div
          v-else-if="item.type === 'escalated-status'"
          class="flex w-full items-center justify-center gap-2 py-2"
        >
          <img :src="icons.statusAlert" alt="" class="size-4 shrink-0 object-contain" />
          <p class="text-center text-sm leading-normal tracking-[0.035px] text-[#F24822]">
            {{ item.label }}
          </p>
        </div>
        <div
          v-else-if="item.type === 'closed-status'"
          class="flex w-full items-center rounded-[5px] border-b border-[#DEE5EC] px-10 py-2 dark:border-[#3b4043]"
        >
          <p class="w-full text-center text-xs leading-[18px] text-[#667085] dark:text-[#9e9589]">
            {{ item.label }}
          </p>
        </div>
        <div
          v-else-if="item.type === 'chatroom-closed'"
          class="flex w-full items-center justify-center gap-2 py-2"
        >
          <svg class="size-4 shrink-0 text-[#667085]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 2H3.333C2.597 2 2 2.597 2 3.333v9.334C2 13.403 2.597 14 3.333 14H6M10.667 11.333 14 8l-3.333-3.333M14 8H6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <p class="text-center text-sm leading-normal tracking-[0.035px] text-[#667085] dark:text-[#9e9589]">
            {{ item.label }}
          </p>
        </div>
        <CprChatMessage
          v-else
          :side="item.side"
          :name="item.name"
          :time="item.time"
          :avatar="item.avatar"
          :subscriber="item.subscriber"
          :texts="item.texts || []"
          :image="item.image || ''"
          :tone="item.tone || 'default'"
        />
      </template>
    </div>

    <!-- Dispute actions — Figma 14:180237 -->
    <div
      v-if="showDisputeActions"
      class="flex w-full shrink-0 flex-wrap items-center justify-end gap-2 bg-white/20 p-2 dark:bg-[#181a1b]/20"
    >
      <DashboardPrimaryButton
        theme="cprDisputeResolved"
        :text="t('customRequest.copy.p326')"
        :left-icon="icons.handshake"
        :wrapper-overrides="btnWrappers"
        @click="emit('accept-clip')"
      />
      <DashboardPrimaryButton
        theme="cprEscalateSupport"
        :text="t('customRequest.copy.p328')"
        :left-icon="icons.headphones"
        :wrapper-overrides="btnWrappers"
        @click="emit('escalate')"
      />
    </div>

    <!-- Normal chat after complete — Start Dispute CTA (Figma 14:180523) -->
    <NotificationCard
      v-if="showStartDisputeCta"
      theme="cprOrderAlert"
      variant="error"
      :description="t('customRequest.copy.p204')"
      :icon="icons.disputeAlert"
      :closable="false"
      class="shrink-0"
    >
      <template #actions>
        <div class="flex w-full items-end justify-end pt-2">
          <DashboardPrimaryButton
            theme="cprStartDisputeChat"
            :text="t('customRequest.copy.p127')"
            :left-icon="icons.escalate"
            :wrapper-overrides="btnWrappers"
            @click="emit('start-dispute')"
          />
        </div>
      </template>
    </NotificationCard>

    <!-- Complete chat history has NO composer (Figma 14:180426) — only dispute CTA -->
    <CprChatComposer
      v-if="showComposer"
      v-model="draft"
      :avatar="composerAvatar"
      :accent="composerAccent"
      :attachment="attachmentUrl"
      class="shrink-0"
      @attach="openFilePicker"
      @remove-attachment="clearAttachment"
      @expand="openAttachmentPreview"
      @send="onSend"
    />

    <input
      v-if="showComposer"
      ref="fileInputRef"
      type="file"
      accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
      class="sr-only"
      tabindex="-1"
      @change="onFilePicked"
    />

    <Teleport to="body">
      <!-- Figma 14:186175 — frosted full-screen zoom; above order chrome (z-20999) -->
      <div
        v-if="previewOpen && attachmentUrl"
        data-base-popup-portaled
        class="fixed inset-0 z-[30000] flex items-center justify-center p-6"
        role="dialog"
        aria-modal="true"
        :aria-label="t('customRequest.composer.expand')"
      >
        <button
          type="button"
          class="absolute inset-0 border-0 bg-black/40 backdrop-blur-[10px]"
          :aria-label="t('customRequest.copy.p004')"
          @click="closeAttachmentPreview"
        />
        <div
          class="relative z-10 inline-flex max-h-[80vh] max-w-[80vw]"
          @click.stop
        >
          <img
            :src="attachmentUrl"
            alt=""
            class="h-auto max-h-[80vh] w-auto max-w-[80vw] object-contain shadow-[0_0_40px_rgba(0,0,0,0.35)]"
          />
          <button
            type="button"
            class="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full border-0 bg-black/55 p-0"
            :aria-label="t('customRequest.copy.p004')"
            @click="closeAttachmentPreview"
          >
            <img :src="icons.close" alt="" class="size-4 object-contain brightness-0 invert" />
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import CprChatMessage from '@/dev/components/chat/CprChatMessage.vue';
import CprChatComposer from '@/dev/components/chat/CprChatComposer.vue';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';

const props = defineProps({
  /** `chat` | `dispute` | `escalated` | `resolved` */
  mode: {
    type: String,
    default: 'chat',
    validator: (v) => ['chat', 'dispute', 'escalated', 'resolved'].includes(v),
  },
  role: {
    type: String,
    default: 'model',
    validator: (v) => ['model', 'fan'].includes(v),
  },
  partyName: {
    type: String,
    default: '',
  },
  partyAvatar: {
    type: String,
    default: '',
  },
  selfAvatar: {
    type: String,
    default: '',
  },
  orderId: {
    type: [String, Number],
    default: '123456',
  },
  /** Fan complete — show Start Dispute Chat banner in normal chat (Figma 14:180523) */
  canStartDispute: {
    type: Boolean,
    default: false,
  },
  /** Fan already marked dispute resolved — chatroom stays closed (Figma 14:180248) */
  disputeResolved: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['back', 'accept-clip', 'escalate', 'start-dispute']);

const { t } = useI18n();
const icons = useCprSrcMap({
  back: 'chevron-left.svg',
  handshake: 'chat-handshake.svg',
  headphones: 'chat-headphones.svg',
  escalate: 'message-alert-square-white.svg',
  warning: 'chat-alert-square.svg',
  statusAlert: 'chat-message-alert.svg',
  disputeAlert: 'chat-message-alert.svg',
  resolved: 'chat-shield-tick.svg',
  close: 'x-close.svg',
});

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const draft = ref('');
const localMessages = ref([]);
const fileInputRef = ref(null);
const attachmentUrl = ref('');
const previewOpen = ref(false);

function openFilePicker() {
  fileInputRef.value?.click();
}

function revokeAttachmentUrl() {
  if (attachmentUrl.value?.startsWith('blob:')) {
    URL.revokeObjectURL(attachmentUrl.value);
  }
}

function clearAttachment() {
  revokeAttachmentUrl();
  attachmentUrl.value = '';
  previewOpen.value = false;
  if (fileInputRef.value) fileInputRef.value.value = '';
}

function onFilePicked(event) {
  const file = event.target?.files?.[0];
  if (!file || !file.type.startsWith('image/')) {
    if (fileInputRef.value) fileInputRef.value.value = '';
    return;
  }
  revokeAttachmentUrl();
  attachmentUrl.value = URL.createObjectURL(file);
  if (fileInputRef.value) fileInputRef.value.value = '';
}

function openAttachmentPreview() {
  if (!attachmentUrl.value) return;
  previewOpen.value = true;
}

function closeAttachmentPreview() {
  previewOpen.value = false;
}

onBeforeUnmount(() => {
  revokeAttachmentUrl();
});

const isDispute = computed(() => props.mode === 'dispute' || props.mode === 'escalated');
const isEscalated = computed(() => props.mode === 'escalated');
/** Resolved mode OR row already resolved — Figma 14:180248 closed chatroom */
const isResolved = computed(() => props.mode === 'resolved' || props.disputeResolved);
const composerAccent = computed(() => (props.role === 'fan' ? 'orange' : 'purple'));
const composerAvatar = computed(() => props.selfAvatar || props.partyAvatar || '');
const showDisputeActions = computed(() => (
  props.mode === 'dispute' && props.role === 'fan' && !props.disputeResolved
));
const showStartDisputeCta = computed(() => (
  props.canStartDispute && props.mode === 'chat' && props.role === 'fan' && !props.disputeResolved
));
/**
 * Composer only while dispute is open (or normal open chat).
 * Resolved / complete-with-dispute-cta / escalated — closed, no replies.
 */
const showComposer = computed(() => {
  if (isResolved.value || isEscalated.value || showStartDisputeCta.value) return false;
  return props.mode === 'dispute' || props.mode === 'chat';
});
const backLabel = computed(() => (
  (isDispute.value || isResolved.value)
    ? t('customRequest.copy.p644')
    : t('customRequest.copy.p122')
));

const otherName = computed(() => props.partyName || t('customRequest.copy.p321'));
const selfName = computed(() => t('customRequest.copy.p323'));
const orderIdLabel = computed(() => String(props.orderId || '123456'));
/** Who filed/escalated — fan handle (model sees party; fan demo uses Mango per Figma) */
const escalatorName = computed(() => (
  props.role === 'model' ? otherName.value : 'Mango'
));

function complaintNotice() {
  const orderId = orderIdLabel.value;
  if (props.role === 'fan') {
    return t('customRequest.copy.p645', { orderId });
  }
  return t('customRequest.copy.p646', { name: escalatorName.value, orderId });
}

function seedResolvedFeed({ you, other, time, selfAvatar, otherAvatar }) {
  // Figma 14:180248 — resolved banner + thread + chatroom closed (no composer)
  localMessages.value = [
    { type: 'date', label: t('customRequest.copy.p660') },
    { type: 'notice', label: complaintNotice() },
    {
      type: 'message',
      side: 'outgoing',
      name: you,
      time,
      avatar: selfAvatar,
      subscriber: false,
      texts: [t('customRequest.copy.p647')],
    },
    {
      type: 'message',
      side: 'incoming',
      name: other,
      time,
      avatar: otherAvatar,
      subscriber: false,
      tone: 'alert',
      texts: [t('customRequest.copy.p658')],
    },
    { type: 'date', label: 'Today' },
    {
      type: 'message',
      side: 'outgoing',
      name: you,
      time,
      avatar: selfAvatar,
      subscriber: false,
      texts: [t('customRequest.copy.p659')],
    },
    {
      type: 'chatroom-closed',
      label: t('customRequest.copy.p657'),
    },
  ];
}

function seedFeed() {
  const other = otherName.value;
  const you = selfName.value;
  const time = t('customRequest.copy.p322');
  const otherAvatar = props.partyAvatar || '';
  const selfAvatar = props.selfAvatar || props.partyAvatar || '';

  // Resolve always wins — closed chatroom even if mode briefly lags
  if (props.mode === 'resolved' || props.disputeResolved) {
    seedResolvedFeed({ you, other, time, selfAvatar, otherAvatar });
    return;
  }

  if (props.mode === 'escalated') {
    localMessages.value = [
      { type: 'notice', label: complaintNotice() },
      {
        type: 'message',
        side: 'outgoing',
        name: you,
        time,
        avatar: selfAvatar,
        subscriber: false,
        texts: [t('customRequest.copy.p647')],
      },
      {
        type: 'message',
        side: 'incoming',
        name: other,
        time,
        avatar: otherAvatar,
        subscriber: false,
        tone: 'alert',
        texts: [t('customRequest.copy.p648')],
      },
      {
        type: 'message',
        side: 'outgoing',
        name: you,
        time,
        avatar: selfAvatar,
        subscriber: false,
        texts: [t('customRequest.copy.p649')],
      },
      {
        type: 'escalated-status',
        label: t('customRequest.copy.p650'),
      },
      {
        type: 'message',
        side: 'incoming',
        name: t('customRequest.copy.p651'),
        time,
        avatar: otherAvatar,
        subscriber: false,
        tone: 'moderator',
        texts: [t('customRequest.copy.p652', { name: escalatorName.value })],
      },
    ];
    return;
  }

  if (props.mode === 'dispute') {
    localMessages.value = [
      { type: 'notice', label: complaintNotice() },
      {
        type: 'message',
        side: 'outgoing',
        name: you,
        time,
        avatar: selfAvatar,
        subscriber: false,
        texts: [t('customRequest.copy.p647')],
      },
      {
        type: 'message',
        side: 'incoming',
        name: other,
        time,
        avatar: otherAvatar,
        subscriber: false,
        texts: [t('customRequest.copy.p648')],
      },
    ];
    return;
  }

  const history = [
    {
      type: 'message',
      side: 'outgoing',
      name: you,
      time,
      avatar: selfAvatar,
      subscriber: false,
      texts: [t('customRequest.copy.p613')],
    },
    { type: 'date', label: 'Mar 23, 2005' },
    {
      type: 'message',
      side: 'incoming',
      name: other,
      time,
      avatar: otherAvatar,
      subscriber: true,
      texts: [t('customRequest.copy.p612'), t('customRequest.copy.p614')],
    },
    {
      type: 'message',
      side: 'outgoing',
      name: you,
      time,
      avatar: selfAvatar,
      subscriber: false,
      texts: [t('customRequest.copy.p613'), t('customRequest.copy.p615')],
    },
    { type: 'date', label: 'Today' },
    {
      type: 'message',
      side: 'incoming',
      name: other,
      time,
      avatar: otherAvatar,
      subscriber: true,
      texts: ['OK'],
    },
  ];

  // Complete chat history — closed notice, no more replies (Figma 14:180426)
  if (props.canStartDispute && props.mode === 'chat') {
    localMessages.value = [
      ...history,
      { type: 'closed-status', label: t('customRequest.copy.p656') },
    ];
    return;
  }

  localMessages.value = [
    {
      type: 'message',
      side: 'incoming',
      name: other,
      time,
      avatar: otherAvatar,
      subscriber: true,
      texts: [t('customRequest.copy.p612')],
    },
    ...history,
  ];
}

const feed = computed(() => localMessages.value);

function onSend() {
  const text = draft.value.trim();
  const image = attachmentUrl.value;
  if (!text && !image) return;
  localMessages.value = [
    ...localMessages.value,
    {
      type: 'message',
      side: 'outgoing',
      name: selfName.value,
      time: t('customRequest.copy.p322'),
      avatar: composerAvatar.value,
      subscriber: false,
      texts: text ? [text] : [],
      image,
    },
  ];
  draft.value = '';
  // Keep blob alive for sent bubble; detach from composer without revoke
  attachmentUrl.value = '';
  previewOpen.value = false;
  if (fileInputRef.value) fileInputRef.value.value = '';
}

watch(
  () => [props.mode, props.role, props.partyName, props.orderId, props.canStartDispute, props.disputeResolved],
  () => {
    seedFeed();
    if (props.disputeResolved || props.mode === 'resolved') {
      clearAttachment();
      draft.value = '';
    }
  },
  { immediate: true },
);
</script>
