<template>
  <DashboardSharedTwoColLayout>
    <div
      data-component="cpr-page"
      class="flex min-w-0 flex-col gap-6 px-4 pb-8 pt-6 md:px-10 md:pt-10"
    >
      <CprCustomRequestSetting
        v-if="isModel && showSetting"
        @close="showSetting = false"
      />

      <header v-else class="flex flex-col gap-6">
        <div class="flex items-start justify-between gap-4">
          <Heading
            tag="h1"
            theme="custom"
            no-wrap
            add-class="text-[30px] font-medium leading-[38px] text-[#475467] dark:text-[#b1aaa0]"
            :text="t('customRequest.copy.p066')"
          />

          <div v-if="isModel" class="flex shrink-0 items-center gap-4">
            <button
              data-action="open-custom-request-setting"
              type="button"
              class="inline-flex items-center gap-2 px-2 py-1"
              @click="showSetting = true"
            >
              <img :src="icons.settings" alt="" class="size-4 shrink-0 object-contain" />
              <span class="whitespace-nowrap text-xs font-semibold capitalize tracking-[0.3px] text-[#667085] dark:text-[#9e9589]">
                {{ t('customRequest.orders.header.setting') }}
              </span>
            </button>

            <button
              data-action="open-blocked-users"
              type="button"
              class="inline-flex items-center gap-2 px-2 py-1"
              @click="showBlockedUsers = true"
            >
              <img :src="icons.blocked" alt="" class="size-4 shrink-0 object-contain" />
              <span class="inline-flex items-start gap-0.5 whitespace-nowrap text-[#FF4405]">
                <span class="text-xs font-semibold capitalize tracking-[0.3px]">
                  {{ t('customRequest.orders.header.blockedUsers') }}
                </span>
                <span class="text-[9px] font-normal leading-[8px] tracking-[0.225px]">9</span>
              </span>
            </button>
          </div>

          <button
            v-else-if="tableRole === 'fan'"
            type="button"
            class="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#07F468] px-3 py-2 text-xs font-semibold text-[#067647] hover:bg-[#07F468]/10"
            @click="onPlaceFanKinksOrder"
          >
            New kinks order
          </button>
        </div>

        <p
          v-if="flowNotice"
          class="rounded-lg border border-[#07F468]/40 bg-[#07F468]/10 px-3 py-2 text-sm text-[#067647]"
        >
          {{ flowNotice }}
        </p>

        <div class="flex flex-wrap items-center gap-4">
          <CprOrderStatusTabs v-model="statusTab" :tabs="statusTabs" />

          <div class="flex min-w-[250px] flex-1 items-center gap-2">
            <label class="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 drop-shadow-[0px_1px_1px_rgba(16,24,40,0.05)]">
              <img :src="icons.search" alt="" class="size-5 shrink-0 object-contain" />
              <input
                id="cpr-orders-search"
                v-model="searchQuery"
                type="text"
                :placeholder="t('customRequest.orders.header.search')"
                class="min-w-0 flex-1 border-0 bg-transparent text-base leading-6 text-[#667085] outline-none placeholder:text-[#667085] dark:text-[#9e9589] dark:placeholder:text-[#9e9589]"
              />
            </label>
            <CprOrderTypeDropdown v-model="orderType" />
          </div>
        </div>
      </header>

      <CprCustomRequestOrdersTable
        v-if="tableRole && !showSetting"
        :role="tableRole"
        :flow="orderType"
        :rows="tableRows"
        @row-more-action="onRowMoreAction"
        @row-action="openOrder"
      />
    </div>

    <Teleport to="body">
      <div
        v-if="isModel && showBlockedUsers && !showSetting"
        class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
        aria-hidden="true"
        @click="showBlockedUsers = false"
      />
    </Teleport>
    <BasePopup
      v-if="isModel"
      :model-value="showBlockedUsers && !showSetting"
      :popup-config="blockedUsersPopupConfig"
      @update:model-value="showBlockedUsers = $event"
    >
      <BlockUserPopup
        @close="showBlockedUsers = false"
        @back="showBlockedUsers = false"
      />
    </BasePopup>

    <CprOrderDetailPopup
      v-if="tableRole"
      :model-value="Boolean(activeOrder)"
      :row="activeOrder"
      :role="tableRole"
      :initial-substep="orderSubstep"
      @update:model-value="onOrderVisibility"
      @block="openOrderBlock"
      @status-change="onOrderStatusChange"
      @pay="onOrderPay"
      @create-order="openCreateOrder"
    />

    <Teleport to="body">
      <div
        v-if="showCreateOrder"
        class="fixed inset-0 z-[22999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
        aria-hidden="true"
        @click="showCreateOrder = false"
      />
    </Teleport>
    <BasePopup
      :model-value="showCreateOrder"
      :popup-config="createOrderPopupConfig"
      @update:model-value="showCreateOrder = $event"
    >
      <CreateOrderPopup
        :items="createOrderPricingItems"
        :adjustment="t('customRequest.copy.p242')"
        :total="t('customRequest.copy.p243')"
        @cancel="showCreateOrder = false"
        @create="onCreateOrderConfirm"
      />
    </BasePopup>

    <GuestPurchaseFlowPopup
      v-if="purchaseOpen"
      v-model="purchaseOpen"
      :product="purchaseProduct"
      :requires-shipping="true"
      :preset="purchasePreset"
      saved-card-variant="default"
      :show-debug="false"
      payment-scenario="success"
      @paid="onPurchasePaid"
    />

    <RequestDeclineOrderConfirmPopup
      :model-value="activePopup === 'decline'"
      @update:model-value="onPopupVisibility"
      @cancel="closePopup"
      @confirm="onModelDeclineConfirm"
    />
    <RequestDeclineOrderConfirmPopup
      :model-value="activePopup === 'cancel'"
      :title="t('customRequest.orders.cancelConfirm')"
      :confirm-text="t('customRequest.orders.menu.cancelOrder')"
      @update:model-value="onPopupVisibility"
      @cancel="closePopup"
      @confirm="onFanCancelConfirm"
    />
    <BlockUserFromPopup
      :model-value="activePopup === 'block'"
      :title="blockTitle"
      @update:model-value="onPopupVisibility"
      @close="closePopup"
      @save="closePopup"
    />
    <CprReportLoggedInPopup
      :model-value="activePopup === 'report'"
      :handle="activeRow?.partyHandle || ''"
      @update:model-value="onPopupVisibility"
      @close="closePopup"
    />
  </DashboardSharedTwoColLayout>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/useAuthStore.js';
import { useCprLiveOrdersStore } from '@/stores/useCprLiveOrdersStore.js';
import DashboardSharedTwoColLayout from '@/templates/dashboard/shared/DashboardSharedTwoColLayout.vue';
import Heading from '@/components/ui/typography/Heading.vue';
import CprCustomRequestOrdersTable from '@/dev/components/cpr-components/CprCustomRequestOrdersTable.vue';
import CprCustomRequestSetting from '@/dev/templates/CPR/CprCustomRequestSetting.vue';
import CprOrderTypeDropdown from '@/dev/components/cpr-components/CprOrderTypeDropdown.vue';
import CprOrderStatusTabs from '@/dev/components/cpr-components/CprOrderStatusTabs.vue';
import BlockUserPopup from '@/dev/components/cpr-components/BlockUserPopup.vue';
import RequestDeclineOrderConfirmPopup from '@/dev/components/cpr-components/RequestDeclineOrderConfirmPopup.vue';
import BlockUserFromPopup from '@/dev/components/cpr-components/BlockUserFromPopup.vue';
import CprReportLoggedInPopup from '@/dev/components/cpr-components/CprReportLoggedInPopup.vue';
import CprOrderDetailPopup from '@/dev/components/cpr-components/CprOrderDetailPopup.vue';
import CreateOrderPopup from '@/dev/components/cpr-components/CreateOrderPopup.vue';
import GuestPurchaseFlowPopup from '@/dev/components/checkout/purchase/GuestPurchaseFlowPopup.vue';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import { getDemoOrderRows } from '@/dev/components/cpr-components/cprCustomRequestOrdersTable.config.js';

const { t } = useI18n();
const authStore = useAuthStore();
const liveOrders = useCprLiveOrdersStore();
const showBlockedUsers = ref(false);

const blockedUsersPopupConfig = {
  actionType: 'popup',
  position: 'center',
  customEffect: 'instant',
  speed: '0ms',
  closeSpeed: '0ms',
  closeEffect: 'instant',
  shouldShowOverlay: false,
  forceZIndex: 22000,
  shouldCloseOnOutsideClick: false,
  shouldCloseOnEscape: true,
  shouldLockBodyScroll: true,
  scrollable: true,
  width: { '<768': '100%', default: '801px' },
  height: { default: 'auto' },
  maxHeight: { default: '90vh' },
};
const showSetting = ref(false);
const orderType = ref('all');
const statusTab = ref('progress');
const searchQuery = ref('');
const activePopup = ref('');
const activeRow = ref(null);
const activeOrder = ref(null);
const orderSubstep = ref('');
const orderStatusOverrides = ref({});
const flowNotice = ref('');
const purchaseOpen = ref(false);
const purchaseRow = ref(null);
const showCreateOrder = ref(false);

const createOrderPopupConfig = {
  actionType: 'popup',
  position: 'center',
  customEffect: 'instant',
  speed: '0ms',
  closeSpeed: '0ms',
  closeEffect: 'instant',
  shouldShowOverlay: false,
  forceZIndex: 23000,
  shouldCloseOnOutsideClick: false,
  shouldCloseOnEscape: true,
  shouldLockBodyScroll: true,
  scrollable: true,
  width: { '<768': '100%', default: '555px' },
  height: { default: 'auto' },
  maxHeight: { default: '90vh' },
};

const createOrderPricingItems = computed(() => [
  { label: t('customRequest.copy.p398'), value: t('customRequest.copy.p379'), price: t('customRequest.copy.p260') },
  { label: t('customRequest.copy.p258'), value: t('customRequest.copy.p622'), price: t('customRequest.copy.p399') },
  { label: t('customRequest.copy.p262'), value: t('customRequest.copy.p623'), price: t('customRequest.copy.p400') },
  { label: t('customRequest.copy.p401'), value: t('customRequest.copy.p624'), price: t('customRequest.copy.p402') },
  { label: t('customRequest.copy.p268'), value: t('customRequest.copy.p625'), price: t('customRequest.copy.p403') },
]);

const orderOpenActions = new Set([
  'viewOrder',
  'confirmOrder',
  'uploadClip',
  'addTracking',
  'viewClip',
  'viewTracking',
  'requirements',
  'actionRequired',
  'payNow',
]);

const blockTitle = computed(() => t('customRequest.orders.blockFrom', {
  handle: activeRow.value?.partyHandle || '',
}));

const tableRole = computed(() => {
  const role = authStore.userRole;
  if (role === 'fan') return 'fan';
  if (role === 'creator' || role === 'model') return 'model';
  return null;
});

const isModel = computed(() => tableRole.value === 'model');

onMounted(() => {
  liveOrders.ensureSeed();
  liveOrders.hydrateFromStorage();
});

const liveRows = computed(() => {
  // Track Pinia orders so model→fan status updates re-render the table.
  void liveOrders.orders;
  return liveOrders.rowsFor(tableRole.value, orderType.value);
});

function showNotice(message) {
  flowNotice.value = message;
  window.clearTimeout(showNotice._timer);
  showNotice._timer = window.setTimeout(() => {
    flowNotice.value = '';
  }, 4000);
}

function closePopup() {
  activePopup.value = '';
  activeRow.value = null;
}

function onPopupVisibility(open) {
  if (!open) closePopup();
}

const purchaseProduct = computed(() => {
  const row = purchaseRow.value;
  return {
    id: row?.id || 'cpr-kinks',
    title: `Custom Kinks ${row?.orderId || '#123456'}`,
    price: String(row?.total || '337.9'),
    finalPrice: String(row?.total || '337.9'),
    currency: 'USD',
    type: 'merch',
    creatorName: 'Princess Carrot Pop',
    bgImage: 'https://i.ibb.co.com/70sHrpv/featured-media-bg.webp',
    image: 'https://i.ibb.co.com/70sHrpv/featured-media-bg.webp',
    creatorAvatar: 'https://i.ibb.co.com/67B4Cz6d/Frame-1410098582.webp',
  };
});

const purchasePreset = {
  loggedIn: true,
  email: 'jane.carter@example.com',
  username: 'janecarter',
  savedCard: {
    id: 'visa-3746',
    number: '4111111111113746',
    holder: 'Jane Carter',
    expiry: '02/30',
    brand: 'visa',
  },
  useNewCard: false,
  shipping: {
    id: 'addr-1',
    firstName: 'Chan',
    lastName: 'Tai Man',
    addressLine1: '10/F Block 5',
    addressLine2: 'Fook Yip Bldg',
    postalCode: '12345',
    city: 'Kwai Chung',
    selectedCountry: 'hong-kong',
    selectedState: '',
  },
  startStep: 2,
};

function openPurchase(row) {
  purchaseRow.value = row;
  purchaseOpen.value = true;
}

function onOrderPay() {
  const row = activeOrder.value;
  if (!row) return;
  activeOrder.value = null;
  openPurchase(row);
}

function openCreateOrder() {
  showCreateOrder.value = true;
}

function onCreateOrderConfirm() {
  const row = activeOrder.value || activeRow.value;
  showCreateOrder.value = false;
  if (row) setRowStatus(row, 'pendingPayment', 'none');
  showNotice('Order confirmed. Fan should see Pending Payment + Pay Now.');
}

function onPurchasePaid() {
  const row = purchaseRow.value;
  purchaseOpen.value = false;
  if (row?.id) {
    liveOrders.setStatus(row.id, 'pendingShipping');
    syncActiveOrder(row.id);
  }
  purchaseRow.value = null;
  showNotice('Payment successful. Waiting for tracking.');
}

function openOrder(payload) {
  const row = payload?.row || payload;
  if (!row) return;
  const action = payload?.action || row.action;
  orderSubstep.value = action === 'addTracking'
    ? 'addTracking'
    : action === 'requirements'
      ? 'editRequirements'
      : '';
  activeOrder.value = row;
}

function onOrderVisibility(open) {
  if (!open) {
    activeOrder.value = null;
    orderSubstep.value = '';
  }
}

function syncActiveOrder(id) {
  if (!activeOrder.value || activeOrder.value.id !== id) return;
  const next = liveRows.value.find((row) => row.id === id);
  if (next) activeOrder.value = next;
}

function resolveLiveOrderId(row, orderId) {
  return orderId || row?.id || '';
}

function setRowStatus(row, statusKey, action = 'none', orderId = '') {
  const id = resolveLiveOrderId(row, orderId);
  if (!id) return;
  if (String(id).startsWith('live-')) {
    liveOrders.setStatus(id, statusKey);
    syncActiveOrder(id);
    return;
  }
  orderStatusOverrides.value = {
    ...orderStatusOverrides.value,
    [id]: { statusKey, action },
  };
  if (activeOrder.value?.id === id) {
    activeOrder.value = { ...activeOrder.value, statusKey, action };
  }
}

function onOrderStatusChange({ statusKey, action, orderId }) {
  const row = activeOrder.value
    || liveRows.value.find((item) => item.id === orderId)
    || { id: orderId };
  setRowStatus(row, statusKey, action, orderId);
  if (statusKey === 'pendingPayment') {
    showNotice('Order confirmed. Fan should see Pending Payment + Pay Now.');
  } else if (statusKey === 'complete') {
    showNotice('Tracking saved. Order marked complete.');
  } else if (statusKey === 'declined') {
    showNotice('Order declined.');
  }
}

function onModelDeclineConfirm() {
  setRowStatus(activeRow.value, 'declined');
  showNotice('Order declined.');
  closePopup();
}

function onFanCancelConfirm() {
  setRowStatus(activeRow.value, 'cancelled');
  showNotice('Order cancelled.');
  closePopup();
}

function openOrderBlock() {
  activeRow.value = activeOrder.value;
  activePopup.value = 'block';
}

function onRowMoreAction({ action, row }) {
  if (orderOpenActions.has(action)) {
    openOrder({ action, row });
    return;
  }
  activeRow.value = row;
  if (action === 'requestDecline') activePopup.value = 'decline';
  else if (action === 'blockUser') activePopup.value = 'block';
  else if (action === 'cancelOrder') activePopup.value = 'cancel';
  else if (action === 'report') activePopup.value = 'report';
  else activeRow.value = null;
}

function onPlaceFanKinksOrder() {
  const order = liveOrders.placeFanKinksOrder();
  showNotice(`Kinks order ${order.orderId} placed. Model can confirm.`);
}

const icons = useCprSrcMap({
  settings: 'settings-02.svg',
  blocked: 'order-more-user-x-02.svg',
  search: 'search-sm.svg',
});

const closedStatuses = ['complete', 'cancelled', 'declined'];

function isShippedOrder(row) {
  return row.flow === 'kinks' && row.statusKey === 'complete';
}

const orderRows = computed(() => {
  if (!tableRole.value) return [];

  // Phase 1: live kinks flow rows (+ any restored static demo rows if flag on)
  const flows = orderType.value === 'all' ? ['kinks', 'clips'] : [orderType.value];
  const staticRows = flows.flatMap((flow) =>
    getDemoOrderRows(tableRole.value, flow).map((row) => {
      const id = `${flow}-${row.id}`;
      const override = orderStatusOverrides.value[id];
      return {
        ...row,
        flow,
        id,
        ...(override || {}),
      };
    }),
  );

  let rows = [...liveRows.value, ...staticRows];

  const query = searchQuery.value.trim().toLowerCase();
  if (query) {
    rows = rows.filter((row) =>
      String(row.orderId || '').toLowerCase().includes(query)
      || String(row.partyHandle || '').toLowerCase().includes(query),
    );
  }
  return rows;
});

watch(liveRows, (rows) => {
  if (!activeOrder.value) return;
  const next = rows.find((row) => row.id === activeOrder.value.id);
  if (next) activeOrder.value = next;
});

watch(tableRole, () => {
  liveOrders.hydrateFromStorage();
});

const statusTabs = computed(() => {
  const rows = orderRows.value;
  const canceled = rows.filter((row) => row.statusKey === 'cancelled' || row.statusKey === 'declined').length;
  const completed = rows.filter((row) => isShippedOrder(row)).length;
  const progress = rows.filter((row) => !closedStatuses.includes(row.statusKey)).length;
  return [
    { id: 'progress', label: t('customRequest.copy.p503'), count: progress },
    { id: 'completed', label: t('customRequest.copy.p504'), count: completed },
    { id: 'canceled', label: t('customRequest.copy.p505'), count: canceled },
    { id: 'all', label: t('customRequest.copy.p506'), count: rows.length },
  ];
});

const tableRows = computed(() => {
  const rows = orderRows.value;
  if (statusTab.value === 'completed') return rows.filter((row) => isShippedOrder(row));
  if (statusTab.value === 'canceled') {
    return rows.filter((row) => row.statusKey === 'cancelled' || row.statusKey === 'declined');
  }
  if (statusTab.value === 'progress') {
    return rows.filter((row) => !closedStatuses.includes(row.statusKey));
  }
  return rows;
});
</script>
