<template>
  <!-- Block on everything — confirm (Figma 14:183014) — UI only -->
  <div
    class="flex w-full max-w-[512px] flex-col gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col gap-2">
      <p
        class="w-full text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <ul
        class="w-full list-disc pl-5 text-sm font-normal leading-5 text-[#344054] dark:text-[#bdb8af]"
      >
        <li v-for="(item, index) in effects" :key="index" class="mb-0">
          {{ item }}
        </li>
      </ul>
    </div>

    <NotificationCard
      theme="cprOrderAlert"
      variant="alert"
      :closable="false"
      :show-icon="false"
    >
      <p class="text-sm font-normal leading-5 text-black dark:text-[#e8e6e3]">
        <span>You can always manage your blocked list on </span>
        <span class="text-[#667085] underline dark:text-[#9e9589]">{{
          settingsLinkText
        }}</span>
        <span>.</span>
      </p>
    </NotificationCard>

    <CheckboxGroup
      v-model="dontShowAgain"
      theme="mintCustom"
      :label="dontShowAgainLabel"
      label-class="text-sm font-normal leading-5 text-[#0C111D] dark:text-[#e8e6e3]"
      wrapper-class="flex w-full items-center gap-2"
    />

    <div class="flex w-full flex-col gap-2">
      <DashboardPrimaryButton
        theme="cprWaitPopupConfirm"
        :text="confirmText"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('confirm')"
      />
      <DashboardPrimaryButton
        theme="cprBlockPopupBack"
        :text="backText"
        custom-class="!w-full !min-w-0 !max-w-none"
        :wrapper-overrides="btnWrappers"
        @click="emit('back')"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';

defineProps({
  title: {
    type: String,
    default: 'Once @Mangoes is blocked, we will:',
  },
  effects: {
    type: Array,
    default: () => [
      'Remove them from your followers and subscriptions.',
      'Prevent them from joining your community or subscriptions in the future',
      'Prevent them from sending you Direct messages, custom request, and XXX.',
      'Prevent them from watching your livestreams.',
      'Prevent them from purchasing gift subs for other users in your channel.',
      "Filter their messages out of the chats you don't moderate.",
    ],
  },
  settingsLinkText: {
    type: String,
    default: 'account > Security and Privacy > blocked user',
  },
  dontShowAgainLabel: {
    type: String,
    default: 'Don’t show this again',
  },
  confirmText: {
    type: String,
    default: 'Block @mangoes on everything',
  },
  backText: {
    type: String,
    default: 'Back',
  },
});

const emit = defineEmits(['confirm', 'back']);

const dontShowAgain = ref(true);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>