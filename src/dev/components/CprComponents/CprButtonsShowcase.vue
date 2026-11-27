<template>
  <!-- CPR desktop buttons — Figma 14:180821 / 14:177222 -->
  <CprButtonShowcaseGroup :items="allItems" />
</template>

<script setup>
import { computed } from 'vue';
import CprButtonShowcaseGroup from './CprButtonShowcaseGroup.vue';

const cdn = '/dev/cdn/custom-request';

const icons = {
  checkCircle: `${cdn}/check-circle.svg`,
  messageDots: `${cdn}/message-dots-circle.svg`,
  uploadCloud: `${cdn}/upload-cloud.svg`,
  extendTime: `${cdn}/extend-time.svg`,
  trackingLocation: `${cdn}/tracking-location.svg`,
  hourglassWait: `${cdn}/hourglass-wait.svg`,
  creditCard: `${cdn}/credit-card-download.svg`,
  acceptCheck: `${cdn}/accept-check.svg`,
  declineX: `${cdn}/decline-x.svg`,
  send: `${cdn}/send-01.svg`,
  eye: `${cdn}/eye.svg`,
  userX: `${cdn}/user-x-02.webp`,
  slashWhite: `${cdn}/slash-circle-01.webp`,
  slashOrange: `${cdn}/slash-circle-decline.webp`,
  messageAlertSquareWhite: `${cdn}/message-alert-square-white.svg`,
  chevronLeft: `${cdn}/chevron-left.webp`,
  plusSquare: `${cdn}/plus-square.svg`,
  uploadTick: `${cdn}/upload-tick.svg`,
};

const wrappers = {
  primaryLg:
    'filter drop-shadow-[4px_3px_0px_#000000] group hover:drop-shadow-[4px_3px_0px_#07F468]',
  primaryMd:
    'filter drop-shadow-[2px_3px_0px_#000000] group hover:drop-shadow-[2px_3px_0px_#07F468]',
  inverse:
    'filter drop-shadow-[2px_3px_0px_#07F468] group hover:drop-shadow-[2px_3px_0px_#000000]',
  chat:
    'filter drop-shadow-[3px_3px_0px_#07F468] group hover:drop-shadow-[3px_3px_0px_#000000]',
  cancelPopup:
    'filter drop-shadow-[3px_3px_0px_#ffffff] group hover:drop-shadow-[3px_3px_0px_#07F468]',
};

/** @type {import('vue').PropType<typeof groups[number]['items'][number]>} */
const groups = [
  {
    id: 'status-slant',
    title: 'Order status & pricing',
    subtitle: 'Banner actions · pricing CTA · tracking',
    items: [
      {
        label: 'CONFIRM & CREATE ORDER',
        theme: 'cprStatusPrimary',
        text: 'CONFIRM & CREATE ORDER',
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryLg,
      },
      {
        label: 'CONFIRM ORDER',
        theme: 'cprPopupCreateOrder',
        text: 'CONFIRM ORDER',
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
      },
      {
        label: 'CREATE ORDER (popup)',
        theme: 'cprPopupCreateOrder',
        text: 'CREATE ORDER',
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
      },
      {
        label: 'UPLOAD CLIP',
        theme: 'cprStatusPrimary',
        text: 'UPLOAD CLIP',
        leftIcon: icons.uploadCloud,
        wrapper: wrappers.primaryLg,
        flowTag: 'clips',
      },
      {
        label: 'Extend Deadline (green slant)',
        theme: 'cprStatusPrimary',
        text: 'Extend Deadline',
        leftIcon: icons.extendTime,
        wrapper: wrappers.primaryMd,
      },
      {
        label: 'Extend Deadline (black slant)',
        theme: 'cprStatusInverse',
        text: 'Extend Deadline',
        leftIcon: icons.extendTime,
        wrapper: wrappers.inverse,
      },
      {
        label: 'Add tracking detail',
        theme: 'cprAddTracking',
        text: 'Add tracking detail',
        leftIcon: icons.trackingLocation,
        wrapper: wrappers.primaryLg,
        flowTag: 'kinks',
      },
      {
        label: 'Edit detail',
        theme: 'cprEditDetail',
        text: 'Edit detail',
        leftIcon: `${cdn}/edit-02.svg`,
        wrapper: wrappers.primaryMd,
        flowTag: 'kinks',
      },
      {
        label: 'OPEN CHAT / CHAT HISTORY',
        theme: 'cprSummaryChat',
        text: 'OPEN CHAT',
        leftIcon: icons.messageDots,
        wrapper: wrappers.chat,
      },
      {
        label: 'Beside — Tracking location',
        theme: 'cprStatusBeside',
        text: 'Tracking location',
        leftIcon: icons.trackingLocation,
      },
      {
        label: 'VIEW CLIP',
        theme: 'cprViewClip',
        text: 'VIEW CLIP',
        leftIcon: icons.eye,
        flowTag: 'clips',
      },
    ],
  },
  {
    id: 'toast-links',
    title: 'Toast / notification links',
    subtitle: 'Detail · View Details · Pay Now · Take action',
    items: [
      {
        label: 'Detail (cyan)',
        theme: 'cprToastLinkNotice',
        text: 'Detail',
        toastArrow: 'notice',
        flowTag: 'clips',
      },
      {
        label: 'View Details (cyan)',
        theme: 'cprToastLinkNotice',
        text: 'View Details',
        toastArrow: 'notice',
        flowTag: 'kinks',
      },
      {
        label: 'Pay Now',
        theme: 'cprToastLinkNotice',
        text: 'Pay Now',
        toastArrow: 'notice',
        flowTag: 'kinks',
      },
      {
        label: 'View Details (warning)',
        theme: 'cprToastLinkAlert',
        text: 'View Details',
        toastArrow: 'alert',
      },
      {
        label: 'Take action',
        theme: 'cprToastLinkAlert',
        text: 'Take action',
        toastArrow: 'alert',
        flowTag: 'clips',
      },
      {
        label: 'Take Action',
        theme: 'cprToastLinkAlert',
        text: 'Take Action',
        toastArrow: 'alert',
        flowTag: 'kinks',
      },
      {
        label: 'View Details (error)',
        theme: 'cprToastLinkError',
        text: 'View Details',
        toastArrow: 'error',
      },
      {
        label: 'View Detail (success)',
        theme: 'cprToastLinkSuccess',
        text: 'View Detail',
        toastArrow: 'success',
      },
    ],
  },
  {
    id: 'toast-cards',
    title: 'Toast card actions',
    subtitle: 'Wait · Refund · Accept · View source',
    items: [
      {
        label: 'Wait for @model',
        theme: 'cprToastWait',
        text: 'Wait for @model',
        leftIcon: icons.hourglassWait,
      },
      {
        label: 'Refund order',
        theme: 'cprToastRefund',
        text: 'Refund order',
        leftIcon: icons.creditCard,
      },
      {
        label: 'Decline (toast)',
        theme: 'cprToastRefund',
        text: 'Decline',
        leftIcon: icons.declineX,
        flowTag: 'clips',
      },
      {
        label: 'Accept Clip',
        theme: 'cprToastAcceptClip',
        text: 'Accept Clip',
        leftIcon: icons.acceptCheck,
        flowTag: 'clips',
      },
      {
        label: 'Accept new deadline',
        theme: 'cprToastAcceptDeadline',
        text: 'Accept new deadline',
        leftIcon: icons.acceptCheck,
        flowTag: 'clips',
      },
      {
        label: 'View source file',
        theme: 'cprToastViewSource',
        text: 'View source file',
        leftIcon: icons.eye,
        flowTag: 'clips',
      },
    ],
  },
  {
    id: 'popups',
    title: 'Popups',
    subtitle: 'Create order · wait/decline · edit requirements',
    items: [
      {
        label: 'Cancel (create order)',
        theme: 'cprPopupCancel',
        text: 'Cancel',
        wrapper: wrappers.cancelPopup,
        fullWidth: true,
      },
      {
        label: 'CREATE ORDER (popup footer)',
        theme: 'cprPopupCreateOrder',
        text: 'CREATE ORDER',
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
        fullWidth: true,
      },
      {
        label: 'Cancel (orange ghost)',
        theme: 'cprWaitPopupCancel',
        text: 'Cancel',
      },
      {
        label: 'Confirm',
        theme: 'cprWaitPopupConfirm',
        text: 'Confirm',
      },
      {
        label: 'Back',
        theme: 'cprWaitPopupCancel',
        text: 'Back',
        flowTag: 'clips',
      },
      {
        label: 'Decline (popup)',
        theme: 'cprWaitPopupConfirm',
        text: 'Decline',
      },
      {
        label: 'Decline Order',
        theme: 'cprWaitPopupConfirm',
        text: 'Decline Order',
        flowTag: 'clips',
      },
      {
        label: 'SEND REQUEST',
        theme: 'cprSendRequest',
        text: 'SEND REQUEST',
        rightIcon: icons.send,
        wrapper: wrappers.primaryMd,
      },
      {
        label: 'Back to order detail',
        theme: 'cprBackToOrder',
        text: 'Back to order detail',
        leftIcon: icons.chevronLeft,
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings / moderation',
    subtitle: 'Block · request decline',
    items: [
      {
        label: 'request decline order',
        theme: 'cprRequestDeclineOrder',
        text: 'request decline order',
        leftIcon: icons.slashWhite,
      },
      {
        label: 'Start Dispute Chat (toast)',
        theme: 'cprStartDisputeChat',
        text: 'Start Dispute Chat',
        leftIcon: icons.messageAlertSquareWhite,
      },
      {
        label: 'Start Dispute Chat (popup)',
        theme: 'cprStartDisputeChatPopup',
        text: 'Start Dispute Chat',
        leftIcon: icons.messageAlertSquareWhite,
      },
      {
        label: 'Block @Mangos',
        theme: 'cprBlockUser',
        text: 'Block @Mangos',
        leftIcon: icons.userX,
      },
      {
        label: 'Block custom request (popup)',
        theme: 'cprBlockPopupRequestBlock',
        text: 'Block @mangoes from sending custom request',
        fullWidth: true,
      },
      {
        label: 'request decline',
        theme: 'cprRequestDecline',
        text: 'request decline',
        leftIcon: icons.slashOrange,
      },
    ],
  },
];

const allItems = computed(() => groups.flatMap((group) => group.items));
</script>