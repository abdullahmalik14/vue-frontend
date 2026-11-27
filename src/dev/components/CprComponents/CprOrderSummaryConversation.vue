<template>
  <!-- Order summary — clips (From + Message from Fan, 14:178919) / kinks (To + card + Message to creator, 14:181564) -->
  <CprOrderSummary :title="title">
    <CprIconLabel
      :icon="userIcon"
      :label="partyLabel"
      :dense="isKinksFlow"
      :icon-class="fieldIconClass"
    >
      <CprOrderSummaryUser
        :avatar="avatar"
        :name="name"
        :email="email"
        :verified="verified"
        :compact="isKinksFlow"
        :verified-icon="verifiedIcon"
      />
      <template #action>
        <div class="filter drop-shadow-[3px_3px_0px_#07F468] group hover:drop-shadow-[3px_3px_0px_#000000]">
          <DashboardPrimaryButton
            theme="cprSummaryChat"
            :text="chatButtonText"
            :left-icon="chatIcon"
            :wrapper-overrides="chatBtnWrappers"
            @click="emit('open-chat')"
          />
        </div>
      </template>
      <template v-if="isKinksFlow && (requestTitle || requestDescription)" #card>
        <CprOrderSummaryRequestCard
          :title="requestTitle"
          :description="requestDescription"
        />
      </template>
    </CprIconLabel>

    <CprIconLabel
      :icon="fileIcon"
      :label="messageLabel"
      :icon-class="fieldIconClass"
    >
      <p class="text-sm leading-5" :class="messageTextClass">
        {{ message }}
      </p>
    </CprIconLabel>
  </CprOrderSummary>
</template>

<script setup>
import { computed } from 'vue';
import CprOrderSummary from './CprOrderSummary.vue';
import CprIconLabel from './CprIconLabel.vue';
import CprOrderSummaryUser from './CprOrderSummaryUser.vue';
import CprOrderSummaryRequestCard from './CprOrderSummaryRequestCard.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import { CPR_FLOW_FIELD_ICON_CLASS } from './cprFlowTheme.js';

const props = defineProps({
  /**
   * `clips` — blue field icons, From + Message from Fan (Figma 14:178919).
   * `kinks` — coral field icons, To + request card + Message to creator (Figma 14:181564).
   */
  flow: {
    type: String,
    default: 'clips',
    validator: (v) => ['clips', 'kinks'].includes(v),
  },
  title: {
    type: String,
    default: 'Order Summary',
  },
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
    default: '/dev/cdn/custom-request/verified-tick.svg',
  },
  message: {
    type: String,
    required: true,
  },
  requestTitle: {
    type: String,
    default: '',
  },
  requestDescription: {
    type: String,
    default: '',
  },
  chatButtonText: {
    type: String,
    default: '',
  },
  userIcon: {
    type: String,
    default: '/dev/cdn/custom-request/user-02.svg',
  },
  fileIcon: {
    type: String,
    default: '/dev/cdn/custom-request/file-02.svg',
  },
  chatIcon: {
    type: String,
    default: '/dev/cdn/custom-request/message-dots-circle.svg',
  },
  chatBtnWrappers: {
    type: Array,
    default: () => [
      { target: 'wrapper1', addClass: '!contents' },
      { target: 'wrapper2', addClass: '!contents' },
    ],
  },
});

const emit = defineEmits(['open-chat']);

const isKinksFlow = computed(() => props.flow === 'kinks');

const fieldIconClass = computed(() => CPR_FLOW_FIELD_ICON_CLASS[props.flow]);

const partyLabel = computed(() => (isKinksFlow.value ? 'To' : 'From'));

const messageLabel = computed(() =>
  isKinksFlow.value ? 'Message to creator' : 'Message from Fan',
);

const messageTextClass = computed(() =>
  isKinksFlow.value
    ? 'text-black dark:text-[#cfcac4]'
    : 'text-[#0C111D] dark:text-[#e8e6e3]',
);

const chatButtonText = computed(
  () => props.chatButtonText || 'OPEN CHAT',
);
</script>