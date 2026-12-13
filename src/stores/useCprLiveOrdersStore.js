import { defineStore } from 'pinia';

export const CPR_PRIMARY_ORDER_ID = 'live-kinks-primary';

const FAN_HANDLE = '@Mangoes4eva';
const MODEL_HANDLE = '@princesscarrotpop';

const MODEL_ACTION = {
  new: 'confirmOrder',
  pendingPayment: 'none',
  pendingShipping: 'addTracking',
  complete: 'viewTracking',
  inDispute: 'viewTracking',
  cancelled: 'none',
  declined: 'none',
};

const FAN_STATUS = {
  new: 'processing',
  pendingPayment: 'pendingPayment',
  pendingShipping: 'pendingShipping',
  complete: 'complete',
  inDispute: 'inDispute',
  cancelled: 'cancelled',
  declined: 'declined',
};

const FAN_ACTION = {
  new: 'requirements',
  pendingPayment: 'payNow',
  pendingShipping: 'none',
  complete: 'viewTracking',
  inDispute: 'actionRequired',
  cancelled: 'none',
  declined: 'none',
};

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

const API = '/__cpr/live-orders';
const POLL_MS = 800;

function fingerprint(list) {
  return JSON.stringify(list || []);
}

function seedOrder() {
  return createKinksOrderFromFan({ id: CPR_PRIMARY_ORDER_ID, orderId: '#123456' });
}

function loadInitialOrders() {
  return [seedOrder()];
}

async function fetchSharedOrders() {
  const response = await fetch(API, { cache: 'no-store' });
  if (!response.ok) throw new Error('cpr live orders fetch failed');
  const payload = await response.json();
  return Array.isArray(payload?.orders) ? payload.orders : [];
}

async function putSharedOrders(orders) {
  await fetch(API, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orders }),
  });
}

export const useCprLiveOrdersStore = defineStore('cprLiveOrders', {
  state: () => ({
    orders: loadInitialOrders(),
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
          return {
            id: order.id,
            orderId: order.orderId,
            flow: order.flow,
            createDate: order.createDate,
            total: order.total,
            partyHandle: role === 'fan' ? order.modelHandle : order.fanHandle,
            statusKey,
            action: role === 'fan'
              ? (FAN_ACTION[order.statusKey] || 'none')
              : (MODEL_ACTION[order.statusKey] || 'none'),
            chat: order.chat !== false,
            chatDot: order.chatDot,
            chatAlert: order.chatAlert,
            waitLabel: order.waitLabel,
            requirements: order.requirements || null,
            deadlineDisplay: order.deadlineDisplay,
            deadline: order.deadline,
            deadlineMeta: order.deadlineMeta,
            deadlineMetaTone: order.deadlineMetaTone,
          };
        });
    },
  },

  actions: {
    applyOrders(list) {
      const next = Array.isArray(list) ? list : [];
      const mark = fingerprint(next);
      if (mark === this._fingerprint) return;
      this._fingerprint = mark;
      this.orders = next;
    },

    async ensureSeed() {
      this.listenForSync();
      await this.hydrateFromStorage();
      if (!this.orders.length) {
        this.applyOrders([seedOrder()]);
        await this.persist();
      }
      this._ready = true;
    },

    async persist() {
      this._saving = true;
      this._fingerprint = fingerprint(this.orders);
      try {
        await putSharedOrders(this.orders);
      } catch {
        /* vite plugin not running — restart Vite after this change */
      } finally {
        this._saving = false;
      }
    },

    async hydrateFromStorage() {
      if (this._saving) return;
      try {
        const remote = await fetchSharedOrders();
        if (remote.length) this.applyOrders(remote);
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
      this._fingerprint = fingerprint(this.orders);
      this.persist();
      return order;
    },

    updateOrder(id, patch) {
      if (!id) return;
      this.orders = this.orders.map((row) => (
        row.id === id ? { ...row, ...patch } : row
      ));
      this._fingerprint = fingerprint(this.orders);
      this.persist();
    },

    setStatus(id, statusKey, extra = {}) {
      if (!id || !statusKey) return;
      const deadline = statusKey === 'pendingShipping'
        ? deadlineStacked('Due in 1 week')
        : statusKey === 'complete'
          ? deadlineStacked('Shipped on Sep 30 2023')
          : deadlineDash();

      this.updateOrder(id, {
        statusKey,
        ...deadline,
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
