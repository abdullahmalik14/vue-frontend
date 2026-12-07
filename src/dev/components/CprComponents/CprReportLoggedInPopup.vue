<template>
  <!-- Report — logged in (Figma 14:200242) — UI only -->
  <div
    class="flex w-full max-w-[560px] flex-col gap-4 bg-black/70 p-6"
  >
    <div class="flex w-full items-start gap-2.5">
      <h2
        class="min-w-0 flex-1 text-2xl font-bold leading-6 tracking-[0.24px] text-[#F5F5F4]"
      >
        {{ title }}
      </h2>
      <button
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0 outline-none"
        :aria-label="closeAriaLabel"
        @click="emit('close')"
      >
        <img :src="assets.close" alt="" class="size-6 object-contain" />
      </button>
    </div>

    <div class="flex w-full flex-col gap-1">
      <p class="text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0]">
        {{ loggedInLabel }}
      </p>
      <div class="flex w-full max-w-[288px] items-center gap-2">
        <div class="relative size-8 shrink-0">
          <img
            :src="avatarSrc"
            alt=""
            class="size-8 rounded-full object-cover shadow-[0px_0px_7.5px_-1.875px_rgba(0,0,0,0.25)]"
          />
          <img
            :src="assets.online"
            alt=""
            class="absolute bottom-0 right-[1.88px] size-[4.5px] object-contain"
          />
        </div>
        <div class="flex min-w-0 flex-1 items-center gap-1 text-xs leading-normal tracking-[-0.12px]">
          <span class="shrink-0 font-medium text-[#D7D3D0]">{{ handle }}</span>
          <span class="truncate font-normal text-[#5F6369]">{{ email }}</span>
        </div>
      </div>
    </div>

    <div class="flex w-full flex-col gap-4 pb-4">
      <div class="flex w-full flex-col">
        <DashboardTextInput
          v-model="username"
          show-label
          :label-text="usernameLabel"
          :label-class="reportLabelClass"
          :placeholder="usernamePlaceholder"
          :wrapper-class="reportInputWrapperClass"
          :input-class="reportInputClass"
        />
        <p
          class="pt-1 text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0] opacity-70"
        >
          {{ usernameHint }}
        </p>
      </div>

      <div class="relative z-20 flex w-full flex-col gap-1">
        <label :class="reportLabelClass">{{ reasonLabel }}</label>
        <UnifiedSelect
          v-model="reportReason"
          :options="reasonOptions"
          variant="cprReport"
          name="cpr-report-reason"
          dropdown-max-height="max-h-60"
        />
      </div>

      <div class="flex w-full flex-col gap-1">
        <DashboardTextInput
          v-model="description"
          show-label
          :label-text="descriptionLabel"
          :label-class="reportLabelClass"
          type="textarea"
          text-area-rows="4"
          :placeholder="descriptionPlaceholder"
          :wrapper-class="reportTextareaWrapperClass"
          :input-class="reportInputClass"
        />
      </div>
    </div>

    <div class="flex w-full items-end justify-end">
      <img
        :src="assets.sendCapLeft"
        alt=""
        class="h-16 w-[25px] shrink-0 object-fill"
        aria-hidden="true"
      />
      <DashboardPrimaryButton
        theme="cprReportSend"
        :text="sendText"
        :disabled="!canSend"
        custom-class="!min-w-0 !max-w-none !flex-1"
        :wrapper-overrides="btnWrappers"
        @click="emit('send', { username, reportReason, description })"
      />
      <img
        :src="assets.sendCapRight"
        alt=""
        class="h-16 w-[25px] shrink-0 object-fill"
        aria-hidden="true"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: { type: String, default: 'Report' },
  loggedInLabel: { type: String, default: 'Logged in as:' },
  handle: { type: String, default: '@whamiko' },
  email: { type: String, default: 'jenny@email.com' },
  avatarSrc: {
    type: String,
    default: '/dev/cdn/custom-request/report-avatar-demo.png',
  },
  usernameLabel: {
    type: String,
    default: 'Username of profile / Name of content (if any)',
  },
  usernamePlaceholder: { type: String, default: 'username' },
  usernameHint: {
    type: String,
    default:
      'Type the username of the profile, or the name/ID of the content you want to report',
  },
  reasonLabel: { type: String, default: 'Report reason' },
  descriptionLabel: { type: String, default: 'Description' },
  descriptionPlaceholder: {
    type: String,
    default: 'Describe what you what to report in details...',
  },
  sendText: { type: String, default: 'Send' },
  closeAriaLabel: { type: String, default: 'Close' },
});

const emit = defineEmits(['close', 'send']);

const cdn = '/dev/cdn/custom-request';

const assets = {
  close: `${cdn}/report-close.svg`,
  online: `${cdn}/report-online.svg`,
  sendCapLeft: `${cdn}/report-send-cap-left.svg`,
  sendCapRight: `${cdn}/report-send-cap-right.svg`,
};

const reportLabelClass =
  'text-xs font-normal leading-6 tracking-[0.12px] text-[#D7D3D0]';

const reportInputWrapperClass =
  '!h-12 !min-h-10 !max-h-[250px] !items-start !rounded-none !rounded-t-[4px] !border-0 !border-b !border-[#44403C] !bg-black/50 !px-2.5 !py-3 !shadow-none';

const reportTextareaWrapperClass =
  '!h-auto !min-h-[8.8125rem] !max-h-[250px] !items-start !rounded-none !rounded-t-[4px] !border-0 !border-b !border-[#44403C] !bg-black/50 !px-2.5 !py-3 !shadow-none';

const reportInputClass =
  'w-full bg-transparent text-base font-normal leading-6 tracking-[0.16px] text-[#F5F5F4] placeholder:text-[#79716B] outline-none';

const username = ref('');
const description = ref('');
const reportReason = ref('fraud');

const reasonOptions = [
  { value: 'fraud', label: 'Potential fraudulent activities' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'spam', label: 'Spam or misleading content' },
  { value: 'other', label: 'Other' },
];

const canSend = computed(
  () =>
    username.value.trim().length > 0 &&
    !!reportReason.value &&
    description.value.trim().length > 0,
);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>