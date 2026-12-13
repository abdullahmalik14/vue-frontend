<template>
  <!-- Order summary — clips (From + Message from Fan, 14:178919) / kinks (To + card + Message to creator, 14:181564) -->
  <CprOrderSummary data-component="cpr-order-summary-conversation" :title="title || t('customRequest.copy.p354')">
    <CprIconLabel
      :icon="userIcon || iconSrc.user"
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
        :verified-icon="verifiedIcon || iconSrc.verified"
      />
      <template #action>
        <div class="filter drop-shadow-[3px_3px_0px_#07F468] group hover:drop-shadow-[3px_3px_0px_#000000]">
          <DashboardPrimaryButton data-action="open-chat"
            theme="cprSummaryChat"
            :text="chatButtonText"
            :left-icon="chatIcon || iconSrc.chat"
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
      :icon="fileIcon || iconSrc.file"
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
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import { useCprSrcMap } from './cprAssets.js';
import CprOrderSummary from './CprOrderSummary.vue';
import CprIconLabel from './CprIconLabel.vue';
import CprOrderSummaryUser from './CprOrderSummaryUser.vue';
import CprOrderSummaryRequestCard from './CprOrderSummaryRequestCard.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import { CPR_FLOW_FIELD_ICON_CLASS } from './cprFlowTheme.js';

const { t } = useI18n();

const iconSrc = useCprSrcMap({
  verified: 'verified-tick.svg',
  user: 'user-02.svg',
  file: 'file-02.svg',
  chat: 'message-dots-circle.svg',
});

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
    default: '',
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
    default: '',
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
    default: '',
  },
  fileIcon: {
    type: String,
    default: '',
  },
  chatIcon: {
    type: String,
    default: '',
  },
  chatBtnWrappers: {
    type: Array,
    default: () => [
      { target: 'wrapper1', addClass: '!contents' },
      { target: 'wrapper2', addClass: '!contents' },
    ],
  },
  partyLabelText: {
    type: String,
    default: '',
  },
  messageLabelText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['open-chat']);

const isKinksFlow = computed(() => props.flow === 'kinks');

const fieldIconClass = computed(() => CPR_FLOW_FIELD_ICON_CLASS[props.flow]);

const partyLabel = computed(() => (
  props.partyLabelText
  || (isKinksFlow.value
    ? t('customRequest.orders.columns.to')
    : t('customRequest.orders.columns.from'))
));

const messageLabel = computed(() => (
  props.messageLabelText
  || (isKinksFlow.value
    ? t('customRequest.copy.p609')
    : t('customRequest.copy.p610'))
));

const messageTextClass = computed(() =>
  isKinksFlow.value
    ? 'text-black dark:text-[#cfcac4]'
    : 'text-[#0C111D] dark:text-[#e8e6e3]',
);

const chatButtonText = computed(
  () => props.chatButtonText || t('customRequest.copy.p086'),
);
</script>