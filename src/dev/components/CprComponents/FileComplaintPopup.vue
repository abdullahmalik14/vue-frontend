<template>
  <!-- File complaint / dispute prompt (Figma 14:180524) — UI only -->
  <div
    class="flex w-full max-w-[512px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <div
        class="flex w-full flex-col gap-4 text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        <p v-if="bodyFirst">{{ bodyFirst }}</p>
        <p v-if="bodySecond">{{ bodySecond }}</p>
      </div>
    </div>

    <div class="flex w-full items-center gap-2">
      <DashboardPrimaryButton
        theme="cprBlockPopupBack"
        :text="backText"
        custom-class="!h-10 !min-h-10 !flex-1 !min-w-[100px]"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
      <DashboardPrimaryButton
        theme="cprStartDisputeChatPopup"
        :text="startChatText"
        :left-icon="messageAlertIcon"
        custom-class="!min-w-[100px]"
        :wrapper-overrides="btnWrappers"
        @click="emit('start-chat')"
      />
    </div>
  </div>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'File complaint for order #123456',
  },
  bodyFirst: {
    type: String,
    default:
      'If you are not satisfied with the order you receive from our creators (e.g. the delivered products does not match the agreed requirements), you can start a chat to resolve dispute with @creator here.',
  },
  bodySecond: {
    type: String,
    default:
      'Our Fansocial representative will when necessary until we have reached a resolution.',
  },
  backText: {
    type: String,
    default: 'Back',
  },
  startChatText: {
    type: String,
    default: 'Start Dispute Chat',
  },
  messageAlertIcon: {
    type: String,
    default: '/dev/cdn/custom-request/message-alert-square-white.svg',
  },
});

const emit = defineEmits(['back', 'start-chat']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>