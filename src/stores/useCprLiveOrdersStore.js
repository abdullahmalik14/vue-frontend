import { defineStore } from 'pinia';

export const CPR_PRIMARY_ORDER_ID = 'live-kinks-primary';

const FAN_HANDLE = '@Mangoes4eva';
const MODEL_HANDLE = '@princesscarrotpop';

const MODEL_ACTION = {
  new: 'confirmOrder',
  pendingPayment: 'none',
  pendingShipping: 'addTracking',
  pendingUpload: 'uploadClip',
  reviewing: 'viewClip',
  complete: 'viewTracking',
  inDispute: 'waitResponse',
  cancelled: 'none',
  declined: 'none',
};

const FAN_STATUS = {
  new: 'processing',
  pendingPayment: 'pendingPayment',
  pendingShipping: 'pendingShipping',
  pendingUpload: 'pendingUpload',
  reviewing: 'reviewing',
  complete: 'complete',
  inDispute: 'inDispute',
  cancelled: 'cancelled',
  declined: 'declined',
};

const FAN_ACTION = {
  new: 'requirements',
  pendingPayment: 'payNow',
  pendingShipping: 'none',
  pendingUpload: 'none',
  reviewing: 'none',
  complete: 'viewTracking',
  inDispute: 'actionRequired',
  cancelled: 'none',
  declined: 'none',
};

const WAIT_FAN = "Waiting for @fan's response";
const WAIT_MODEL = "Waiting for @model's response";

function resolveModelAction(order) {
  if (order.flow === 'clips') {
    if (order.statusKey === 'new') return 'confirmOrder';
    if (order.statusKey === 'pendingPayment') return 'none';
    if (order.statusKey === 'pendingUpload') return 'uploadClip';
    if (order.statusKey === 'inDispute') return 'uploadClip';
    if (order.statusKey === 'reviewing' || order.statusKey === 'complete') return 'viewClip';
    if (order.statusKey === 'cancelled' || order.statusKey === 'declined') return 'none';
    return MODEL_ACTION[order.statusKey] || 'none';
  }
  if (order.statusKey === 'inDispute') {
    return order.disputePhase === 'waiting' ? 'addTracking' : 'waitResponse';
  }
  return MODEL_ACTION[order.statusKey] || 'none';
}

function resolveFanAction(order) {
  if (order.flow === 'clips') {
    if (order.statusKey === 'new') return 'requirements';
    if (order.statusKey === 'pendingPayment') return 'payNow';
    if (order.statusKey === 'pendingUpload' || order.statusKey === 'reviewing') return 'none';
    if (order.statusKey === 'inDispute') {
      return order.disputePhase === 'waiting' ? 'waitResponse' : 'actionRequired';
    }
    if (order.statusKey === 'complete') return 'viewClip';
    if (order.statusKey === 'cancelled' || order.statusKey === 'declined') return 'none';
    return FAN_ACTION[order.statusKey] || 'none';
  }
  if (order.statusKey === 'inDispute') {
    return order.disputePhase === 'waiting' ? 'waitResponse' : 'actionRequired';
  }
  return FAN_ACTION[order.statusKey] || 'none';
}

function resolveWaitLabel(role, order) {
  if (order.statusKey !== 'inDispute') return order.waitLabel;
  if (role === 'model' && order.disputePhase !== 'waiting') return WAIT_FAN;
  if (role === 'fan' && order.disputePhase === 'waiting') return WAIT_MODEL;
  return order.waitLabel;
}

function resolveDeadline(order) {
  if (order.statusKey === 'inDispute') {
    return {
      deadlineDisplay: order.deadlineDisplay || 'stacked',
      deadline: order.deadline || '22 Jan 2022',
      deadlineMeta: order.deadlineMeta || 'Due 2 days ago',
      deadlineMetaTone: 'danger',
    };
  }
  // Complete / reviewing / shipped — never keep leftover dispute danger red
  const overdue = order.deadlineMeta === 'Due 2 days ago';
  return {
    deadlineDisplay: order.deadlineDisplay,
    deadline: order.deadline,
    deadlineMeta: order.deadlineMeta,
    deadlineMetaTone: overdue ? 'danger' : '',
  };
}

function deadlineDash() {
  return {
    deadlineDisplay: 'dash',
    deadlineMeta: '',
    deadlineMetaTone: '',
  };
}

function deadlineStacked(meta, { danger = false } = {}) {
  return {
    deadlineDisplay: 'stacked',
    deadline: '22 Jan 2022',
    deadlineMeta: meta,
    deadlineMetaTone: danger ? 'danger' : '',
  };
}

function createKinksOrderFromFan({
  id = `live-kinks-${Date.now()}`,
  orderId = '#123456',
} = {}) {
  return {
    id,
    orderId,
    flow: 'kinks',
    createDate: '22 Jan 2022',
    total: '9.99',
    fanHandle: FAN_HANDLE,
    modelHandle: MODEL_HANDLE,
    statusKey: 'new',
    chat: true,
    chatDot: true,
    ...deadlineDash(),
  };
}

function createClipsOrderFromFan({
  id = `live-clips-${Date.now()}`,
  orderId = '#123456',
} = {}) {
  return {
    id,
    orderId,
    flow: 'clips',
    createDate: '22 Jan 2022',
    total: '9.99',
    fanHandle: FAN_HANDLE,
    modelHandle: MODEL_HANDLE,
    statusKey: 'new',
    chat: true,
    chatDot: true,
    clip: null,
    ...deadlineDash(),
  };
}

const API = '/__cpr/live-orders';
const POLL_MS = 800;
/** Keep shared store lean — full video data URLs choke Vite + every tab poll. */
const MAX_PERSISTED_DATA_URL = 80_000;

function sanitizePersistedUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('blob:')) return '';
  if (url.startsWith('data:') && url.length > MAX_PERSISTED_DATA_URL) return '';
  return url;
}

function leanClip(clip) {
  if (!clip || typeof clip !== 'object') return null;
  return {
    mediaFileName: typeof clip.mediaFileName === 'string' ? clip.mediaFileName : '',
    thumbnailTab: typeof clip.thumbnailTab === 'string' ? clip.thumbnailTab : '',
    blurEnabled: !!clip.blurEnabled,
    blurLevel: Number.isFinite(clip.blurLevel) ? clip.blurLevel : 0,
    mediaUrl: sanitizePersistedUrl(clip.mediaUrl),
    thumbnailUrl: sanitizePersistedUrl(clip.thumbnailUrl),
  };
}

function leanOrder(order) {
  if (!order || typeof order !== 'object') return order;
  if (!('clip' in order)) return order;
  return { ...order, clip: leanClip(order.clip) };
}

function leanOrders(orders) {
  return (Array.isArray(orders) ? orders : []).map(leanOrder);
}

function fingerprint(orders, toasts) {
  return JSON.stringify({ orders: leanOrders(orders), toasts: toasts || [] });
}

function seedOrder() {
  return createKinksOrderFromFan({ id: CPR_PRIMARY_ORDER_ID, orderId: '#123456' });
}

function loadInitialOrders() {
  return [seedOrder()];
}

async function fetchSharedStore() {
  const response = await fetch(API, { cache: 'no-store' });
  if (!response.ok) throw new Error('cpr live orders fetch failed');
  const payload = await response.json();
  if (Array.isArray(payload)) return { orders: payload, toasts: [] };
  return {
    orders: Array.isArray(payload?.orders) ? payload.orders : [],
    toasts: Array.isArray(payload?.toasts) ? payload.toasts : [],
  };
}

async function putSharedStore({ orders, toasts }) {
  await fetch(API, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orders, toasts }),
  });
}

export const useCprLiveOrdersStore = defineStore('cprLiveOrders', {
  state: () => ({
    orders: loadInitialOrders(),
    toasts: [],
    _listening: false,
    _pollTimer: 0,
    _fingerprint: '',
    _ready: false,
    _saving: false,
  }),

  getters: {
    rowsFor: (state) => (role, flow = 'all') => {
      if (!role) return [];
      return state.orders
        .filter((order) => flow === 'all' || order.flow === flow)
        .map((order) => {
          const statusKey = role === 'fan'
            ? (FAN_STATUS[order.statusKey] || order.statusKey)
            : order.statusKey;
          const deadline = resolveDeadline(order);
          return {
            id: order.id,
            orderId: order.orderId,
            flow: order.flow,
            createDate: order.createDate,
            total: order.total,
            partyHandle: role === 'fan' ? order.modelHandle : order.fanHandle,
            statusKey,
            action: role === 'fan'
              ? resolveFanAction(order)
              : resolveModelAction(order),
            chat: order.chat !== false,
            chatDot: order.chatDot,
            chatAlert: order.chatAlert,
            waitLabel: resolveWaitLabel(role, order),
            disputePhase: order.disputePhase || '',
            disputeResolved: Boolean(order.disputeResolved),
            cancelReason: order.cancelReason || '',
            requirements: order.requirements || null,
            tracking: order.tracking || null,
            clip: order.clip || null,
            deadlineDisplay: deadline.deadlineDisplay,
            deadline: deadline.deadline,
            deadlineMeta: deadline.deadlineMeta,
            deadlineMetaTone: deadline.deadlineMetaTone,
          };
        });
    },

    toastsFor: (state) => (role) => {
      if (!role) return [];
      return (state.toasts || []).filter((toast) => toast.role === role);
    },
  },

  actions: {
    applyStore({ orders, toasts }) {
      const nextOrders = Array.isArray(orders) ? orders : [];
      const nextToasts = Array.isArray(toasts) ? toasts : [];
      const mark = fingerprint(nextOrders, nextToasts);
      if (mark === this._fingerprint) return;
      this._fingerprint = mark;
      this.orders = nextOrders;
      this.toasts = nextToasts;
    },

    async ensureSeed() {
      this.listenForSync();
      await this.hydrateFromStorage();
      if (!this.orders.length) {
        this.applyStore({ orders: [seedOrder()], toasts: this.toasts });
        await this.persist();
      }
      this._ready = true;
    },

    async persist() {
      this._saving = true;
      const orders = leanOrders(this.orders);
      this.orders = orders;
      this._fingerprint = fingerprint(orders, this.toasts);
      try {
        await putSharedStore({ orders, toasts: this.toasts });
      } catch {
        /* vite plugin not running — restart Vite after this change */
      } finally {
        this._saving = false;
      }
    },

    async hydrateFromStorage() {
      if (this._saving) return;
      try {
        const remote = await fetchSharedStore();
        if (remote.orders.length || remote.toasts.length) {
          this.applyStore({
            orders: leanOrders(remote.orders),
            toasts: remote.toasts,
          });
        }
      } catch {
        /* stay on current list */
      }
    },

    listenForSync() {
      if (this._listening || typeof window === 'undefined') return;
      this._listening = true;

      const poll = () => {
        this.hydrateFromStorage();
      };

      this._pollTimer = window.setInterval(poll, POLL_MS);
      window.addEventListener('focus', poll);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') poll();
      });
    },

    placeFanKinksOrder() {
      const nextNum = 123456 + this.orders.length;
      const order = createKinksOrderFromFan({
        id: `live-kinks-${Date.now()}`,
        orderId: `#${nextNum}`,
      });
      this.orders = [order, ...this.orders];
      this._fingerprint = fingerprint(this.orders, this.toasts);
      this.persist();
      return order;
    },

    placeFanClipsOrder() {
      const nextNum = 123456 + this.orders.length;
      const order = createClipsOrderFromFan({
        id: `live-clips-${Date.now()}`,
        orderId: `#${nextNum}`,
      });
      this.orders = [order, ...this.orders];
      this._fingerprint = fingerprint(this.orders, this.toasts);
      this.persist();
      return order;
    },

    updateOrder(id, patch) {
      if (!id) return;
      const nextPatch = patch?.clip ? { ...patch, clip: leanClip(patch.clip) } : patch;
      this.orders = this.orders.map((row) => (
        row.id === id ? leanOrder({ ...row, ...nextPatch }) : row
      ));
      this._fingerprint = fingerprint(this.orders, this.toasts);
      this.persist();
    },

    pushToast({ role, type, orderId = '', orderLabel = '' }) {
      if (!role || !type) return;
      const toast = {
        id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role,
        type,
        orderId,
        orderLabel,
        createdAt: Date.now(),
      };
      this.toasts = [toast, ...this.toasts].slice(0, 20);
      this._fingerprint = fingerprint(this.orders, this.toasts);
      this.persist();
      return toast;
    },

    dismissToast(id) {
      if (!id) return;
      this.toasts = this.toasts.filter((toast) => toast.id !== id);
      this._fingerprint = fingerprint(this.orders, this.toasts);
      this.persist();
    },

    setStatus(id, statusKey, extra = {}) {
      if (!id || !statusKey) return;
      const current = this.orders.find((row) => row.id === id);
      const isClips = current?.flow === 'clips' || extra.flow === 'clips';
      const deadline = statusKey === 'pendingShipping' || statusKey === 'pendingUpload'
        ? deadlineStacked(statusKey === 'pendingUpload' ? 'Due in 1 week' : 'Due in 1 week')
        : statusKey === 'reviewing'
          ? deadlineStacked('uploaded on Sep 30 2023')
          : statusKey === 'complete'
            ? deadlineStacked(isClips ? 'uploaded on Sep 30 2023' : 'Shipped on Sep 30 2023')
            : statusKey === 'inDispute'
              ? deadlineStacked('Due 2 days ago', { danger: true })
              : deadlineDash();

      const disputeDefaults = statusKey === 'inDispute'
        ? { disputePhase: extra.disputePhase || 'decide', disputeResolved: false }
        : {
          disputePhase: '',
          waitLabel: '',
          // Keep resolved flag across complete/reviewing updates unless explicitly set
          disputeResolved: extra.disputeResolved !== undefined
            ? Boolean(extra.disputeResolved)
            : Boolean(current?.disputeResolved),
        };

      const cancelDefaults = statusKey === 'cancelled'
        ? { cancelReason: extra.cancelReason || '', disputePhase: '' }
        : statusKey === 'inDispute'
          ? {}
          : { cancelReason: '' };

      this.updateOrder(id, {
        statusKey,
        ...deadline,
        ...disputeDefaults,
        ...cancelDefaults,
        ...extra,
      });
    },
  },
});

/** @deprecated use useCprLiveOrdersStore — kept so old imports keep working briefly */
export function placeFanKinksOrder() {
  return useCprLiveOrdersStore().placeFanKinksOrder();
}

export function setLiveOrderStatus(id, statusKey, extra = {}) {
  useCprLiveOrdersStore().setStatus(id, statusKey, extra);
}
