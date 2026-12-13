import { createStepStateEngine } from '@/utils/stateEngine.js';

const KINKS_STEPS = ['p330', 'p331', 'p332', 'p333'];

/** Substep inside the order card. Null is the status card. */
export const CPR_ORDER_SUBSTEP = {
  addTracking: 'addTracking',
  editRequirements: 'editRequirements',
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
    ...partial,
  };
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
  'model-kinks-inDispute': view({
    titleKey: 'p142',
    descriptionKey: 'p143',
    filledCount: 3,
    activeStep: 3,
    showPayment: true,
  }),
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
  'model-clips-inDispute': view({
    titleKey: 'p155',
    descriptionKey: 'p156',
    filledCount: 4,
    activeStep: 4,
  }),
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
  'fan-kinks-inDispute': view({
    titleKey: 'p232',
    descriptionKey: 'p189',
    filledCount: 3,
    activeStep: 3,
    showPayment: true,
  }),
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
  }),
  'fan-clips-pendingPayment': view({
    titleKey: 'p147',
    descriptionKey: 'p148',
    filledCount: 2,
    hintIndex: 1,
    hintKey: 'p334',
  }),
  'fan-clips-pendingUpload': view({
    titleKey: 'p153',
    descriptionKey: 'p154',
    filledCount: 3,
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
  }),
  'fan-clips-inDispute': view({
    titleKey: 'p188',
    descriptionKey: 'p189',
    filledCount: 3,
    activeStep: 3,
  }),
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

export function getOrderDetailView(role, flow, statusKey) {
  const key = `${role}-${flow}-${statusKey}`;
  return VIEWS[key] || VIEWS[`${role}-${flow}-${role === 'fan' ? 'processing' : 'new'}`] || VIEWS['model-kinks-new'];
}
