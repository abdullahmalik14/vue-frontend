const cdn = '/dev/cdn/custom-request';

/** In Dispute / Declined — status label on black bar only */
export const orderDisputeStatusText = '#FF692E';

/** Overdue deadline lines + kinks Order# accent */
export const orderDeadlineDangerText = '#FF4405';

/** Figma table/cell deadline column (14:176127 / 406 / 744 / 177010) */
export const orderDeadlinePrimaryText = '#0C111D';
export const orderDeadlineMetaText = '#667085';
export const orderDeadlineDashText = '#475467';

/** Unread chat badge on utilities icons */
export const orderNotificationDotColor = '#FF0066';

export const orderTableAssets = {
  kinksHeader: `${cdn}/kinks-header-icon.svg`,
  clipsHeader: `${cdn}/film-clips-header.svg`,
  avatarFan: `${cdn}/avatar-mangoes.png`,
  avatarCreator: `${cdn}/avatar-mango.png`,
  checkCircleBroken: `${cdn}/check-circle-broken.svg`,
  uploadCloud: `${cdn}/upload-cloud.svg`,
  mark: `${cdn}/mark.svg`,
  wallet: `${cdn}/wallet-02.svg`,
  edit05: `${cdn}/edit-05.svg`,
  eye: `${cdn}/eye.svg`,
  arrowUpRight: `${cdn}/arrow-up-right.svg`,
  hourglassWait: `${cdn}/hourglass-wait.svg`,
  /** Figma orders table — grey dots bubble (14:176079 utilities) */
  chatRow: `${cdn}/order-chat-dots.png`,
  /** View Tracking / In Dispute row — orange alert bubble */
  chatDispute: `${cdn}/order-chat-alert.png`,
  more: `${cdn}/order-more-vertical.png`,
  messageAlert: `${cdn}/message-alert-square.svg`,
};

/** @typedef {'light' | 'dark' | 'native'} OrderStatusIconMode */

/**
 * @type {Record<string, { label: string, iconBg: string, textColor: string, icon: string, iconMode?: OrderStatusIconMode }>}
 */
export const orderStatusVisual = {
  new: {
    label: 'New',
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/stars-01.svg`,
    iconMode: 'light',
  },
  processing: {
    label: 'Processing',
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/stars-01.svg`,
    iconMode: 'light',
  },
  pendingPayment: {
    label: 'Pending Payment',
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/credit-card-download.svg`,
    iconMode: 'light',
  },
  pendingShipping: {
    label: 'Pending Shipping',
    iconBg: '#FDB022',
    textColor: '#FDB022',
    icon: `${cdn}/tracking-location.svg`,
    iconMode: 'light',
  },
  pendingUpload: {
    label: 'Pending Upload',
    iconBg: '#FDB022',
    textColor: '#FDB022',
    icon: `${cdn}/upload-cloud.svg`,
    iconMode: 'light',
  },
  reviewing: {
    label: 'Reviewing',
    iconBg: '#EAECF0',
    textColor: '#D0D5DD',
    icon: `${cdn}/order-status-reviewing.png`,
    iconMode: 'light',
  },
  complete: {
    label: 'Complete',
    iconBg: '#07F468',
    textColor: '#07F468',
    icon: `${cdn}/check-circle-broken.svg`,
    iconMode: 'none',
  },
  inDispute: {
    label: 'In Dispute',
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-in-dispute.png`,
    iconMode: 'light',
  },
  cancelled: {
    label: 'Cancelled',
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/x-close-badge.svg`,
    iconMode: 'light',
  },
  declined: {
    label: 'Declined',
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-declined.png`,
    iconMode: 'light',
  },
};

/**
 * Model Kinks — status badge icons (Figma 14:176392).
 * Coloured tile + black glyph + label on black bar.
 */
/**
 * Model Clips — status badge icons (Figma 14:176115).
 */
export const modelClipsStatusFigma = {
  new: {
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/stars-01.svg`,
    iconMode: 'none',
  },
  pendingPayment: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/credit-card-download.svg`,
    iconMode: 'light',
  },
  pendingUpload: {
    iconBg: '#FFBB54',
    textColor: '#FDB022',
    icon: `${cdn}/upload-cloud.svg`,
    iconMode: 'light',
  },
  reviewing: {
    iconBg: '#EAECF0',
    textColor: '#D0D5DD',
    icon: `${cdn}/order-status-reviewing.png`,
    iconMode: 'light',
  },
  complete: {
    iconBg: '#07F468',
    textColor: '#07F468',
    icon: `${cdn}/check-circle-broken.svg`,
    iconMode: 'none',
  },
  inDispute: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-in-dispute.png`,
    iconMode: 'light',
  },
  cancelled: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/x-close-badge.svg`,
    iconMode: 'light',
  },
  declined: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-declined.png`,
    iconMode: 'light',
  },
};

/**
 * Fan Clips — status badge icons (Figma 14:176732).
 */
export const fanClipsStatusFigma = {
  processing: {
    label: 'Processing',
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/upload-cloud.svg`,
    iconMode: 'light',
  },
  pendingPayment: {
    iconBg: '#FDB022',
    textColor: '#FDB022',
    icon: `${cdn}/credit-card-download.svg`,
    iconMode: 'light',
  },
  pendingUpload: {
    iconBg: '#D0D5DD',
    textColor: '#F9FAFB',
    icon: `${cdn}/upload-cloud.svg`,
    iconMode: 'light',
  },
  reviewing: {
    iconBg: '#EAECF0',
    textColor: '#D0D5DD',
    icon: `${cdn}/order-status-reviewing.png`,
    iconMode: 'light',
  },
  complete: {
    iconBg: '#07F468',
    textColor: '#07F468',
    icon: `${cdn}/check-circle-broken.svg`,
    iconMode: 'none',
  },
  inDispute: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-in-dispute.png`,
    iconMode: 'light',
  },
  cancelled: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/x-close-badge.svg`,
    iconMode: 'light',
  },
  declined: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-declined.png`,
    iconMode: 'light',
  },
};

/**
 * Fan Kinks — status badge icons (Figma 14:176998).
 */
export const fanKinksStatusFigma = {
  processing: {
    label: 'Processing',
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/upload-cloud.svg`,
    iconMode: 'light',
  },
  pendingPayment: {
    iconBg: '#FDB022',
    textColor: '#FDB022',
    icon: `${cdn}/credit-card-download.svg`,
    iconMode: 'light',
  },
  pendingShipping: {
    iconBg: '#D0D5DD',
    textColor: '#F9FAFB',
    icon: `${cdn}/mark.svg`,
    iconMode: 'light',
  },
  complete: {
    iconBg: '#07F468',
    textColor: '#07F468',
    icon: `${cdn}/check-circle-broken.svg`,
    iconMode: 'none',
  },
  inDispute: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-in-dispute.png`,
    iconMode: 'light',
  },
  cancelled: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/x-close-badge.svg`,
    iconMode: 'light',
  },
  declined: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-declined.png`,
    iconMode: 'light',
  },
};

export const modelKinksStatusFigma = {
  new: {
    iconBg: '#FFE500',
    textColor: '#FFE500',
    icon: `${cdn}/stars-01.svg`,
    iconMode: 'none',
  },
  pendingPayment: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/credit-card-download.svg`,
    iconMode: 'light',
  },
  pendingShipping: {
    iconBg: '#FDB022',
    textColor: '#FDB022',
    icon: `${cdn}/mark.svg`,
    iconMode: 'light',
  },
  complete: {
    iconBg: '#07F468',
    textColor: '#07F468',
    icon: `${cdn}/check-circle-broken.svg`,
    iconMode: 'none',
  },
  inDispute: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-in-dispute.png`,
    iconMode: 'light',
  },
  cancelled: {
    iconBg: '#D0D5DD',
    textColor: '#D0D5DD',
    icon: `${cdn}/x-close-badge.svg`,
    iconMode: 'light',
  },
  declined: {
    iconBg: orderDisputeStatusText,
    textColor: orderDisputeStatusText,
    icon: `${cdn}/order-status-declined.png`,
    iconMode: 'light',
  },
};

/** Figma overrides per table (14:176079 / 358 / 696 / 962) */
const statusVisualByVariant = {
  'model-clips': {},
  'model-kinks': {},
  'fan-clips': {},
  'fan-kinks': {},
};

/**
 * @param {'model' | 'fan'} role
 * @param {'kinks' | 'clips'} flow
 * @param {string} statusKey
 */
export function getStatusVisual(role, flow, statusKey) {
  const base = orderStatusVisual[statusKey];
  if (!base) return null;

  if (role === 'model' && flow === 'kinks' && modelKinksStatusFigma[statusKey]) {
    return {
      label: base.label,
      ...modelKinksStatusFigma[statusKey],
    };
  }

  if (role === 'model' && flow === 'clips' && modelClipsStatusFigma[statusKey]) {
    return {
      label: base.label,
      ...modelClipsStatusFigma[statusKey],
    };
  }

  if (role === 'fan' && flow === 'clips' && fanClipsStatusFigma[statusKey]) {
    return {
      label: fanClipsStatusFigma[statusKey].label ?? base.label,
      ...fanClipsStatusFigma[statusKey],
    };
  }

  if (role === 'fan' && flow === 'kinks' && fanKinksStatusFigma[statusKey]) {
    return {
      label: fanKinksStatusFigma[statusKey].label ?? base.label,
      ...fanKinksStatusFigma[statusKey],
    };
  }

  const variant = `${role}-${flow}`;
  const patch = statusVisualByVariant[variant]?.[statusKey] ?? {};
  return { ...base, ...patch };
}

/**
 * @param {'model' | 'fan'} role
 */
export function getOrderTableColumns(role) {
  const partyLabel = role === 'model' ? 'From' : 'To';

  return [
    {
      key: 'order',
      label: 'Order#',
      basis: 'min-w-0 shrink-0 basis-[11%]',
      grow: false,
    },
    {
      key: 'party',
      label: partyLabel,
      basis: 'min-w-0 shrink-0 basis-[13%]',
      grow: false,
    },
    {
      key: 'status',
      label: 'Status',
      basis: 'min-w-0 shrink-0 basis-[10.5rem] max-w-[10.5rem]',
      grow: false,
    },
    {
      key: 'deadline',
      label: 'Deadline',
      basis: 'min-w-0 shrink-0 basis-[12%]',
      grow: false,
    },
    {
      key: 'createDate',
      label: 'Create Date',
      basis: 'min-w-0 shrink-0 basis-[11%]',
      grow: false,
    },
    {
      key: 'total',
      label: 'Total',
      basis: 'min-w-0 shrink-0 basis-[9%]',
      grow: false,
    },
    {
      key: 'action',
      label: '',
      basis: 'min-w-0 shrink-0 basis-[19%]',
      grow: false,
      align: 'right',
    },
    {
      key: 'utilities',
      label: '',
      basis: 'min-w-0 shrink-0 basis-[4.5rem] max-w-[4.5rem]',
      grow: false,
      align: 'right',
    },
  ];
}

const base = {
  orderId: '#123456',
  createDate: '22 Jan 2022',
  total: '9.99',
};

/** @param {'dash' | 'stacked'} display */
function deadlineDash() {
  return { deadlineDisplay: 'dash' };
}

function deadlineStacked(meta, { danger = false } = {}) {
  return {
    deadlineDisplay: 'stacked',
    deadline: '22 Jan 2022',
    deadlineMeta: meta,
    ...(danger ? { deadlineMetaTone: 'danger' } : {}),
  };
}

const demoRowsByVariant = {
  'model-kinks': [
    {
      id: 1,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'new',
      action: 'confirmOrder',
      chat: true,
    },
    {
      id: 2,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'pendingPayment',
      action: 'none',
      chat: true,
    },
    {
      id: 3,
      ...base,
      ...deadlineStacked('Due in 1 week'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'pendingShipping',
      action: 'addTracking',
      chat: true,
      chatDot: true,
    },
    {
      id: 4,
      ...base,
      ...deadlineStacked('Due 2 days ago', { danger: true }),
      partyHandle: '@Mangoes4eva',
      statusKey: 'pendingShipping',
      action: 'waitResponse',
      waitLabel: "Waiting for @fan's response",
      chat: true,
    },
    {
      id: 5,
      ...base,
      ...deadlineStacked('Shipped on Sep 30 2023'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'complete',
      action: 'viewTracking',
      chat: true,
    },
    {
      id: 6,
      ...base,
      ...deadlineStacked('Shipped on Sep 30 2023'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'inDispute',
      action: 'viewTracking',
      chat: true,
      chatDot: true,
      chatAlert: true,
    },
    {
      id: 7,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'cancelled',
      action: 'none',
      chat: false,
    },
    {
      id: 8,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'declined',
      action: 'none',
      chat: false,
    },
  ],
  'model-clips': [
    {
      id: 1,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'new',
      action: 'confirmOrder',
      chat: true,
    },
    {
      id: 2,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'pendingPayment',
      action: 'none',
      chat: true,
    },
    {
      id: 3,
      ...base,
      ...deadlineStacked('Due 2 days ago', { danger: true }),
      partyHandle: '@Mangoes4eva',
      statusKey: 'pendingUpload',
      action: 'uploadClip',
      chat: true,
      chatDot: true,
    },
    {
      id: 4,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'reviewing',
      action: 'viewClip',
      chat: true,
    },
    {
      id: 5,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'complete',
      action: 'viewClip',
      chat: true,
    },
    {
      id: 6,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@Mangoes4eva',
      statusKey: 'inDispute',
      action: 'viewClip',
      chat: true,
      chatDot: true,
      chatAlert: true,
    },
    {
      id: 7,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'cancelled',
      action: 'none',
      chat: false,
    },
    {
      id: 8,
      ...base,
      ...deadlineDash(),
      partyHandle: '@Mangoes4eva',
      statusKey: 'declined',
      action: 'none',
      chat: false,
    },
  ],
  'fan-kinks': [
    {
      id: 1,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'processing',
      action: 'requirements',
      chat: true,
    },
    {
      id: 2,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'pendingPayment',
      action: 'payNow',
      chat: true,
      chatDot: true,
    },
    {
      id: 3,
      ...base,
      ...deadlineStacked('Due in 1 week'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'pendingShipping',
      action: 'none',
      chat: true,
    },
    {
      id: 4,
      ...base,
      ...deadlineStacked('Due 2 days ago', { danger: true }),
      partyHandle: '@princesscarrotpop',
      statusKey: 'pendingShipping',
      action: 'waitResponse',
      waitLabel: "Waiting for @model's response",
      chat: true,
    },
    {
      id: 5,
      ...base,
      ...deadlineStacked('Shipped on Sep 30 2023'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'complete',
      action: 'viewTracking',
      chat: true,
    },
    {
      id: 6,
      ...base,
      ...deadlineStacked('Shipped on Sep 30 2023'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'inDispute',
      action: 'actionRequired',
      chat: true,
      chatDot: true,
      chatAlert: true,
    },
    {
      id: 7,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'cancelled',
      action: 'none',
      chat: false,
    },
    {
      id: 8,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'declined',
      action: 'none',
      chat: false,
    },
  ],
  'fan-clips': [
    {
      id: 1,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'processing',
      action: 'requirements',
      chat: true,
    },
    {
      id: 2,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'pendingPayment',
      action: 'payNow',
      chat: true,
      chatDot: true,
    },
    {
      id: 3,
      ...base,
      ...deadlineStacked('Due 2 days ago', { danger: true }),
      partyHandle: '@princesscarrotpop',
      statusKey: 'pendingUpload',
      action: 'none',
      chat: true,
    },
    {
      id: 4,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'reviewing',
      action: 'viewClip',
      chat: true,
    },
    {
      id: 5,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'complete',
      action: 'viewClip',
      chat: true,
    },
    {
      id: 6,
      ...base,
      ...deadlineStacked('uploaded on Sep 30 2023'),
      partyHandle: '@princesscarrotpop',
      statusKey: 'inDispute',
      action: 'actionRequired',
      chat: true,
      chatDot: true,
      chatAlert: true,
    },
    {
      id: 7,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'cancelled',
      action: 'none',
      chat: false,
    },
    {
      id: 8,
      ...base,
      ...deadlineDash(),
      partyHandle: '@princesscarrotpop',
      statusKey: 'declined',
      action: 'none',
      chat: false,
    },
  ],
};

/**
 * @param {'model' | 'fan'} role
 * @param {'kinks' | 'clips'} flow
 */
export function getDemoOrderRows(role, flow) {
  const key = `${role}-${flow}`;
  return demoRowsByVariant[key] ? [...demoRowsByVariant[key]] : [];
}

export const flowVisual = {
  kinks: {
    label: 'Kinks',
    stripClass: 'bg-[#FEE8D6] dark:bg-[#4a2202]',
    textColor: orderDeadlineDangerText,
    icon: orderTableAssets.kinksHeader,
  },
  clips: {
    label: 'Clips',
    stripClass: 'bg-[#D1E9FF] dark:bg-[#0c2d4a]',
    textColor: '#3320C6',
    icon: orderTableAssets.clipsHeader,
  },
};