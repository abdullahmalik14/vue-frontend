import { createStepStateEngine } from '@/utils/stateEngine.js';

/** Creator custom request setting screens (Figma section 14:175030). */
export const CPR_SETTING_STEP = {
  list: 1,
  editKinks: 2,
  editClips: 3,
  editClipsError: 4,
};

function emptyForm() {
  return {
    description: '',
    delivery: {
      week1: '30',
      week2: '20',
      week3: '10',
      week4: '0',
    },
    deliveryExtras: [],
    options: [
      { id: '1', name: '', price: '50' },
      { id: '2', name: '', price: '20' },
      { id: '3', name: '', price: '50' },
    ],
  };
}

function clipsForm() {
  return {
    ...emptyForm(),
    videoLength: {
      min5: '30',
      min10: '20',
      min30: '10',
      min60: '0',
    },
    videoLengthExtras: [],
  };
}

export function createCustomRequestSettingEngine() {
  return createStepStateEngine({
    flowId: 'cpr-custom-request-setting',
    initialStep: CPR_SETTING_STEP.list,
    urlSync: 'none',
    persist: false,
    defaults: {
      allowFanCustomRequestForm: false,
      kinks: emptyForm(),
      clips: clipsForm(),
    },
  });
}
