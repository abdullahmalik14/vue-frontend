import { createStepStateEngine } from '@/utils/stateEngine.js';

const KINKS_STEPS = ['p330', 'p331', 'p332', 'p333'];

/** Substep inside the order card. Null is the status card. */
export const CPR_ORDER_SUBSTEP = {
  addTracking: 'addTracking',
  editRequirements: 'editRequirements',
  uploadClip: 'uploadClip',
  /** Order chat / dispute chat panel inside detail popup (Figma 14:180080). */
  chat: 'chat',
};

export function createCustomRequestOrderEngine() {
  return createStepStateEngine({
    flowId: 'cpr-order-detail',
    initialStep: 1,
    urlSync: 'none',
    persist: false,
    defaults: {
      trackingMode: 'manual',
      courier: '',
      trackingNumber: '',
      screenshotUrl: '',
      screenshotName: '',
      trackingSaved: false,
    },
  });
}

/** CPR clips upload inside order detail — steps only, no media-page store. */
export const CPR_UPLOAD_CLIP_STEP = {
  idle: 1,
  uploading: 2,
  processing: 3,
  thumbnail: 4,
};

export const CPR_UPLOAD_CLIP_SUBSTEP = {
  chooseScreenshot: 'chooseScreenshot',
  uploadThumbnail: 'uploadThumbnail',
};

export function createCprUploadClipEngine() {
  return createStepStateEngine({
    flowId: 'cpr-upload-clip',
    initialStep: CPR_UPLOAD_CLIP_STEP.idle,
    urlSync: 'none',
    persist: false,
    defaults: {
      progress: 0,
      mediaUrl: '',
      mediaFileName: '',
      customThumbUrl: '',
      selectedThumbIndex: 0,
      blurEnabled: false,
      blurLevel: '20px',
      showSuccessToast: false,
    },
  });
}
const CLIPS_STEPS = ['p330', 'p331', 'p336', 'p337', 'p338'];

function view(partial) {
  return {
    showSteps: true,
    filledCount: 1,
    activeStep: 0,
    showConfirm: false,
    showModelActions: false,
    primaryTextKey: '',
    primaryIcon: '',
    secondaryTextKey: '',
    secondaryIcon: '',
    secondaryTheme: 'cprStatusBeside',
    hintIndex: -1,
    hintKey: '',
    descriptionExtraKey: '',
    showPayment: false,
    showTracking: false,
    showTrackingEdit: false,
    showBlock: false,
    showEditRequirements: false,
    showPayNow: false,
    delayAlert: '',
    /** Fan clips complete — delivered file + Start Dispute Chat (Figma 14:180530) */
    showDeliveredClip: false,
    showStartDispute: false,
    ...partial,
  };
}

function kinksDelayDecide(role) {
  if (role === 'model') {
    return view({
      titleKey: 'p142',
      descriptionKey: 'p143',
      filledCount: 3,
      activeStep: 3,
      hintIndex: 2,
      hintKey: 'p335',
      showPayment: true,
      showBlock: true,
      delayAlert: 'modelDecide',
    });
  }
  return view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    activeStep: 3,
    hintIndex: 2,
    hintKey: 'p335',
    showPayment: true,
    delayAlert: 'fanDecide',
  });
}

function kinksDelayWaiting(role) {
  if (role === 'model') {
    return view({
      titleKey: 'p142',
      descriptionKey: 'p143',
      filledCount: 3,
      activeStep: 3,
      hintIndex: 2,
      hintKey: 'p335',
      primaryTextKey: 'p083',
      primaryIcon: 'tracking-location.svg',
      showPayment: true,
      showBlock: true,
      delayAlert: 'modelWaiting',
    });
  }
  return view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    activeStep: 3,
    hintIndex: 2,
    hintKey: 'p335',
    showPayment: true,
    delayAlert: 'fanWaiting',
  });
}

/** Clips pending-upload delay — Figma 14:190045 (model can still upload). */
function clipsDelayDecide(role) {
  if (role === 'model') {
    return view({
      titleKey: 'p142',
      descriptionKey: 'p149',
      filledCount: 3,
      activeStep: 3,
      hintIndex: 2,
      hintKey: 'p335',
      primaryTextKey: 'p079',
      primaryIcon: 'upload-cloud.svg',
      showBlock: true,
      delayAlert: 'modelDecide',
    });
  }
  return view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    activeStep: 3,
    hintIndex: 2,
    hintKey: 'p335',
    showPayment: true,
    delayAlert: 'fanDecide',
  });
}

function clipsDelayWaiting(role) {
  if (role === 'model') {
    return view({
      titleKey: 'p142',
      descriptionKey: 'p149',
      filledCount: 3,
      activeStep: 3,
      hintIndex: 2,
      hintKey: 'p335',
      primaryTextKey: 'p079',
      primaryIcon: 'upload-cloud.svg',
      showBlock: true,
      delayAlert: 'modelWaiting',
    });
  }
  return view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    activeStep: 3,
    hintIndex: 2,
    hintKey: 'p335',
    showPayment: true,
    delayAlert: 'fanWaiting',
  });
}

/** Fan: Figma 14:182568 · Model: Figma 14:182782 */
function cancelledNotFulfilled(role) {
  if (role === 'fan') {
    return view({
      titleKey: 'p166',
      descriptionKey: 'p167',
      descriptionExtraKey: 'p168',
      showSteps: false,
    });
  }
  return view({
    titleKey: 'p169',
    descriptionKey: 'p168',
    showSteps: false,
  });
}

/** Banner copy already used on the CPR components page, keyed by role + flow + status. */
const VIEWS = {
  'model-kinks-new': view({
    titleKey: 'p132',
    descriptionKey: 'p133',
    showConfirm: true,
    showModelActions: true,
  }),
  'model-kinks-pendingPayment': view({
    titleKey: 'p140',
    descriptionKey: 'p141',
    filledCount: 2,
    hintIndex: 1,
    hintKey: 'p334',
  }),
  'model-kinks-pendingShipping': view({
    titleKey: 'p142',
    descriptionKey: 'p143',
    filledCount: 3,
    hintIndex: 2,
    hintKey: 'p335',
    primaryTextKey: 'p083',
    primaryIcon: 'tracking-location.svg',
    showPayment: true,
    showBlock: true,
  }),
  'model-kinks-complete': view({
    titleKey: 'p628',
    descriptionKey: 'p629',
    filledCount: 4,
    hintIndex: 2,
    hintKey: 'p630',
    showPayment: true,
    showTracking: true,
    showTrackingEdit: true,
    showBlock: true,
  }),
  'model-kinks-inDispute': kinksDelayDecide('model'),
  'model-kinks-cancelled': view({
    titleKey: 'p137',
    descriptionKey: 'p138',
    descriptionExtraKey: 'p139',
    showSteps: false,
  }),
  'model-kinks-declined': view({
    titleKey: 'p134',
    descriptionKey: 'p135',
    descriptionExtraKey: 'p136',
    showSteps: false,
  }),

  'model-clips-new': view({
    titleKey: 'p132',
    descriptionKey: 'p133',
    showConfirm: true,
    showModelActions: true,
  }),
  'model-clips-pendingPayment': view({
    titleKey: 'p140',
    descriptionKey: 'p141',
    filledCount: 2,
    hintIndex: 1,
    hintKey: 'p334',
  }),
  'model-clips-pendingUpload': view({
    titleKey: 'p152',
    descriptionKey: 'p149',
    filledCount: 3,
    hintIndex: 2,
    hintKey: 'p339',
    primaryTextKey: 'p079',
    primaryIcon: 'upload-cloud.svg',
    secondaryTextKey: 'p081',
    secondaryIcon: 'clock-plus.svg',
    secondaryTheme: 'cprStatusInverse',
    showBlock: true,
  }),
  'model-clips-reviewing': view({
    titleKey: 'p155',
    descriptionKey: 'p156',
    filledCount: 4,
  }),
  'model-clips-complete': view({
    titleKey: 'p159',
    descriptionKey: 'p160',
    filledCount: 5,
  }),
  'model-clips-inDispute': clipsDelayDecide('model'),
  'model-clips-cancelled': view({
    titleKey: 'p166',
    descriptionKey: 'p167',
    descriptionExtraKey: 'p168',
    showSteps: false,
  }),
  'model-clips-declined': view({
    titleKey: 'p134',
    descriptionKey: 'p135',
    descriptionExtraKey: 'p136',
    showSteps: false,
  }),

  'fan-kinks-processing': view({
    titleKey: 'p145',
    descriptionKey: 'p146',
    showEditRequirements: true,
  }),
  'fan-kinks-pendingPayment': view({
    titleKey: 'p147',
    descriptionKey: 'p148',
    filledCount: 2,
    hintIndex: 1,
    hintKey: 'p334',
    showPayNow: true,
  }),
  'fan-kinks-pendingShipping': view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    hintIndex: 2,
    hintKey: 'p335',
    showPayment: true,
  }),
  'fan-kinks-complete': view({
    titleKey: 'p626',
    descriptionKey: 'p627',
    filledCount: 4,
    hintIndex: 2,
    hintKey: 'p630',
    showPayment: true,
    showTracking: true,
  }),
  'fan-kinks-inDispute': kinksDelayDecide('fan'),
  'fan-kinks-cancelled': view({
    titleKey: 'p137',
    descriptionKey: 'p138',
    descriptionExtraKey: 'p139',
    showSteps: false,
  }),
  'fan-kinks-declined': view({
    titleKey: 'p163',
    descriptionKey: 'p164',
    descriptionExtraKey: 'p165',
    showSteps: false,
  }),

  'fan-clips-processing': view({
    titleKey: 'p145',
    descriptionKey: 'p146',
    showEditRequirements: true,
  }),
  'fan-clips-pendingPayment': view({
    titleKey: 'p147',
    descriptionKey: 'p148',
    filledCount: 2,
    hintIndex: 1,
    hintKey: 'p334',
    showPayNow: true,
  }),
  'fan-clips-pendingUpload': view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
    hintIndex: 2,
    hintKey: 'p340',
    showPayment: true,
  }),
  'fan-clips-reviewing': view({
    titleKey: 'p157',
    descriptionKey: 'p158',
    filledCount: 4,
  }),
  'fan-clips-complete': view({
    titleKey: 'p161',
    descriptionKey: 'p162',
    filledCount: 5,
    showDeliveredClip: true,
    showStartDispute: true,
  }),
  'fan-clips-inDispute': clipsDelayDecide('fan'),
  'fan-clips-cancelled': view({
    titleKey: 'p166',
    descriptionKey: 'p167',
    descriptionExtraKey: 'p168',
    showSteps: false,
  }),
  'fan-clips-declined': view({
    titleKey: 'p163',
    descriptionKey: 'p164',
    descriptionExtraKey: 'p165',
    showSteps: false,
  }),
};

export function orderDetailSteps(flow) {
  return flow === 'clips' ? CLIPS_STEPS : KINKS_STEPS;
}

export function getOrderDetailView(role, flow, statusKey, extras = {}) {
  if (statusKey === 'inDispute') {
    if (flow === 'clips') {
      return extras.disputePhase === 'waiting'
        ? clipsDelayWaiting(role)
        : clipsDelayDecide(role);
    }
    if (flow === 'kinks') {
      return extras.disputePhase === 'waiting'
        ? kinksDelayWaiting(role)
        : kinksDelayDecide(role);
    }
  }
  if (statusKey === 'cancelled' && extras.cancelReason === 'notFulfilledOnTime') {
    return cancelledNotFulfilled(role);
  }
  const key = `${role}-${flow}-${statusKey}`;
  const view = VIEWS[key]
    || VIEWS[`${role}-${flow}-${role === 'fan' ? 'processing' : 'new'}`]
    || VIEWS['model-kinks-new'];
  // Fan already resolved this order's dispute — never show Start Dispute warning again
  if (view?.showStartDispute && extras.disputeResolved) {
    return { ...view, showStartDispute: false };
  }
  return view;
}
