<template>
  <!-- CPR desktop buttons — Figma 14:180821 / 14:177222 -->
  <CprButtonShowcaseGroup data-component="cpr-buttons-showcase" :items="allItems" />
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import CprButtonShowcaseGroup from './CprButtonShowcaseGroup.vue';
import { useCprSrcMap } from './cprAssets.js';

const { t } = useI18n();

const iconSrc = useCprSrcMap({
  checkCircle: 'check-circle.svg',
  messageDots: 'message-dots-circle.svg',
  uploadCloud: 'upload-cloud.svg',
  extendTime: 'extend-time.svg',
  trackingLocation: 'tracking-location.svg',
  hourglassWait: 'hourglass-wait.svg',
  creditCard: 'credit-card-download.svg',
  acceptCheck: 'accept-check.svg',
  declineX: 'decline-x.svg',
  send: 'send-01.svg',
  eye: 'eye.svg',
  userX: 'user-x-02.webp',
  slashWhite: 'slash-circle-01.webp',
  slashOrange: 'slash-circle-decline.webp',
  messageAlertSquareWhite: 'message-alert-square-white.svg',
  chevronLeft: 'chevron-left.webp',
  plusSquare: 'plus-square.svg',
  uploadTick: 'upload-tick.svg',
  edit: 'edit-02.svg',
});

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
const groups = computed(() => {
  const icons = iconSrc.value;
  return [
  {
    id: 'status-slant',
    title: t('customRequest.copy.p073'),
    subtitle: t('customRequest.copy.p074'),
    items: [
      {
        label: t('customRequest.copy.p075'),
        theme: 'cprStatusPrimary',
        text: t('customRequest.copy.p075'),
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryLg,
      },
      {
        label: t('customRequest.copy.p076'),
        theme: 'cprPopupCreateOrder',
        text: t('customRequest.copy.p076'),
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
      },
      {
        label: t('customRequest.copy.p077'),
        theme: 'cprPopupCreateOrder',
        text: t('customRequest.copy.p078'),
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
      },
      {
        label: t('customRequest.copy.p079'),
        theme: 'cprStatusPrimary',
        text: t('customRequest.copy.p079'),
        leftIcon: icons.uploadCloud,
        wrapper: wrappers.primaryLg,
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p080'),
        theme: 'cprStatusPrimary',
        text: t('customRequest.copy.p081'),
        leftIcon: icons.extendTime,
        wrapper: wrappers.primaryMd,
      },
      {
        label: t('customRequest.copy.p082'),
        theme: 'cprStatusInverse',
        text: t('customRequest.copy.p081'),
        leftIcon: icons.extendTime,
        wrapper: wrappers.inverse,
      },
      {
        label: t('customRequest.copy.p083'),
        theme: 'cprAddTracking',
        text: t('customRequest.copy.p083'),
        leftIcon: icons.trackingLocation,
        wrapper: wrappers.primaryLg,
        flowTag: 'kinks',
      },
      {
        label: t('customRequest.copy.p084'),
        theme: 'cprEditDetail',
        text: t('customRequest.copy.p084'),
        leftIcon: icons.edit,
        wrapper: wrappers.primaryMd,
        flowTag: 'kinks',
      },
      {
        label: t('customRequest.copy.p085'),
        theme: 'cprSummaryChat',
        text: t('customRequest.copy.p086'),
        leftIcon: icons.messageDots,
        wrapper: wrappers.chat,
      },
      {
        label: t('customRequest.copy.p087'),
        theme: 'cprStatusBeside',
        text: t('customRequest.copy.p088'),
        leftIcon: icons.trackingLocation,
      },
      {
        label: t('customRequest.copy.p089'),
        theme: 'cprViewClip',
        text: t('customRequest.copy.p089'),
        leftIcon: icons.eye,
        flowTag: 'clips',
      },
    ],
  },
  {
    id: 'toast-links',
    title: t('customRequest.copy.p090'),
    subtitle: t('customRequest.copy.p091'),
    items: [
      {
        label: t('customRequest.copy.p092'),
        theme: 'cprToastLinkNotice',
        text: t('customRequest.copy.p093'),
        toastArrow: 'notice',
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p094'),
        theme: 'cprToastLinkNotice',
        text: t('customRequest.copy.p095'),
        toastArrow: 'notice',
        flowTag: 'kinks',
      },
      {
        label: t('customRequest.copy.p096'),
        theme: 'cprToastLinkNotice',
        text: t('customRequest.copy.p096'),
        toastArrow: 'notice',
        flowTag: 'kinks',
      },
      {
        label: t('customRequest.copy.p097'),
        theme: 'cprToastLinkAlert',
        text: t('customRequest.copy.p095'),
        toastArrow: 'alert',
      },
      {
        label: t('customRequest.copy.p098'),
        theme: 'cprToastLinkAlert',
        text: t('customRequest.copy.p098'),
        toastArrow: 'alert',
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p099'),
        theme: 'cprToastLinkAlert',
        text: t('customRequest.copy.p099'),
        toastArrow: 'alert',
        flowTag: 'kinks',
      },
      {
        label: t('customRequest.copy.p100'),
        theme: 'cprToastLinkError',
        text: t('customRequest.copy.p095'),
        toastArrow: 'error',
      },
      {
        label: t('customRequest.copy.p101'),
        theme: 'cprToastLinkSuccess',
        text: t('customRequest.copy.p102'),
        toastArrow: 'success',
      },
    ],
  },
  {
    id: 'toast-cards',
    title: t('customRequest.copy.p103'),
    subtitle: t('customRequest.copy.p104'),
    items: [
      {
        label: t('customRequest.copy.p105'),
        theme: 'cprToastWait',
        text: t('customRequest.copy.p105'),
        leftIcon: icons.hourglassWait,
      },
      {
        label: t('customRequest.copy.p106'),
        theme: 'cprToastRefund',
        text: t('customRequest.copy.p106'),
        leftIcon: icons.creditCard,
      },
      {
        label: t('customRequest.copy.p107'),
        theme: 'cprToastRefund',
        text: t('customRequest.copy.p108'),
        leftIcon: icons.declineX,
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p109'),
        theme: 'cprToastAcceptClip',
        text: t('customRequest.copy.p109'),
        leftIcon: icons.acceptCheck,
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p110'),
        theme: 'cprToastAcceptDeadline',
        text: t('customRequest.copy.p110'),
        leftIcon: icons.acceptCheck,
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p111'),
        theme: 'cprToastViewSource',
        text: t('customRequest.copy.p111'),
        leftIcon: icons.eye,
        flowTag: 'clips',
      },
    ],
  },
  {
    id: 'popups',
    title: t('customRequest.copy.p112'),
    subtitle: t('customRequest.copy.p113'),
    items: [
      {
        label: t('customRequest.copy.p114'),
        theme: 'cprPopupCancel',
        text: t('customRequest.copy.p115'),
        wrapper: wrappers.cancelPopup,
        fullWidth: true,
      },
      {
        label: t('customRequest.copy.p116'),
        theme: 'cprPopupCreateOrder',
        text: t('customRequest.copy.p078'),
        leftIcon: icons.checkCircle,
        wrapper: wrappers.primaryMd,
        fullWidth: true,
      },
      {
        label: t('customRequest.copy.p117'),
        theme: 'cprWaitPopupCancel',
        text: t('customRequest.copy.p115'),
      },
      {
        label: t('customRequest.copy.p118'),
        theme: 'cprWaitPopupConfirm',
        text: t('customRequest.copy.p118'),
      },
      {
        label: t('customRequest.copy.p016'),
        theme: 'cprWaitPopupCancel',
        text: t('customRequest.copy.p016'),
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p119'),
        theme: 'cprWaitPopupConfirm',
        text: t('customRequest.copy.p108'),
      },
      {
        label: t('customRequest.copy.p120'),
        theme: 'cprWaitPopupConfirm',
        text: t('customRequest.copy.p120'),
        flowTag: 'clips',
      },
      {
        label: t('customRequest.copy.p121'),
        theme: 'cprSendRequest',
        text: t('customRequest.copy.p121'),
        rightIcon: icons.send,
        wrapper: wrappers.primaryMd,
      },
      {
        label: t('customRequest.copy.p122'),
        theme: 'cprBackToOrder',
        text: t('customRequest.copy.p122'),
        leftIcon: icons.chevronLeft,
      },
    ],
  },
  {
    id: 'settings',
    title: t('customRequest.copy.p123'),
    subtitle: t('customRequest.copy.p124'),
    items: [
      {
        label: t('customRequest.copy.p125'),
        theme: 'cprRequestDeclineOrder',
        text: t('customRequest.copy.p125'),
        leftIcon: icons.slashWhite,
      },
      {
        label: t('customRequest.copy.p126'),
        theme: 'cprStartDisputeChat',
        text: t('customRequest.copy.p127'),
        leftIcon: icons.messageAlertSquareWhite,
      },
      {
        label: t('customRequest.copy.p128'),
        theme: 'cprStartDisputeChatPopup',
        text: t('customRequest.copy.p127'),
        leftIcon: icons.messageAlertSquareWhite,
      },
      {
        label: t('customRequest.copy.p129'),
        theme: 'cprBlockUser',
        text: t('customRequest.copy.p129'),
        leftIcon: icons.userX,
      },
      {
        label: t('customRequest.copy.p130'),
        theme: 'cprBlockPopupRequestBlock',
        text: t('customRequest.copy.p022'),
        fullWidth: true,
      },
      {
        label: t('customRequest.copy.p131'),
        theme: 'cprRequestDecline',
        text: t('customRequest.copy.p131'),
        leftIcon: icons.slashOrange,
      },
    ],
  },
];
});

const allItems = computed(() => groups.value.flatMap((group) => group.items));
</script>