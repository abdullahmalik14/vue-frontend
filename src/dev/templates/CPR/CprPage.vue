<template>
  <DashboardSharedTwoColLayout>
    <div
      data-component="cpr-page"
      class="flex min-w-0 flex-col pb-8 md:pt-10"
    >
      <!-- Header / setting keep page padding; table below is full-bleed -->
      <div
        class="flex min-w-0 flex-col md:gap-6 gap-0"
        :class="settingEditFullWidth ? 'px-0' : ''"
      >
      <div
        v-if="isModel && showSetting"
        :class="settingEditFullWidth ? 'px-0' : 'px-4 md:px-10'"
      >
        <CprCustomRequestSetting
          :compact="isCompact"
          @close="closeSetting"
          @step-change="settingStep = $event"
          @blocked-users="showBlockedUsers = true"
        />
      </div>

        <header v-if="showOrdersChrome" class="px-4 md:px-10 flex flex-col gap-4 md:gap-6">
          <!-- Below 768 (Figma 14:163876): search + filter share one bar -->
          <div class="flex flex-col gap-3 md:hidden">
            <div v-if="tableRole === 'fan'" class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-2 rounded-lg border border-[#07F468] px-3 py-2 text-xs font-semibold text-[#067647] hover:bg-[#07F468]/10"
                @click="onPlaceFanKinksOrder"
              >
                New kinks order
              </button>
              <button
                type="button"
                class="inline-flex items-center gap-2 rounded-lg border border-[#22CCEE] px-3 py-2 text-xs font-semibold text-[#0E7090] hover:bg-[#22CCEE]/10"
                @click="onPlaceFanClipsOrder"
              >
                New clips order
              </button>
            </div>

            <div class="-mx-4 inline-flex h-12 w-[calc(100%+2rem)] items-center justify-center bg-white/70 backdrop-blur-[50px] dark:bg-white/10">
              <label class="flex min-w-0 flex-1 items-center gap-2 px-3">
                <img :src="icons.search" alt="" class="size-5 shrink-0 object-contain" />
                <input
                  id="cpr-orders-search-compact"
                  v-model="searchQuery"
                  type="text"
                  :placeholder="t('customRequest.orders.header.search')"
                  class="min-w-0 flex-1 border-0 bg-transparent text-base leading-6 text-[#344054] outline-none placeholder:text-[#667085] dark:text-[#dbd8d3] dark:placeholder:text-[#9e9589]"
                />
              </label>
              <button
                data-action="toggle-order-filter-drawer"
                type="button"
                class="inline-flex size-10 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                :aria-expanded="filterDrawerOpen"
                :aria-label="t('customRequest.orders.header.filter')"
                @click="toggleFilterDrawer"
              >
                <svg class="size-5 text-[#667085] dark:text-[#9e9589]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M2.5 3.333h15L11.667 10.5v5.417L8.333 17.5v-7L2.5 3.333Z" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>

          </div>

          <div class="hidden flex-col gap-6 md:flex">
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
                  @click="openSetting"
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

              <div v-else-if="tableRole === 'fan'" class="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-lg border border-[#07F468] px-3 py-2 text-xs font-semibold text-[#067647] hover:bg-[#07F468]/10"
                  @click="onPlaceFanKinksOrder"
                >
                  New kinks order
                </button>
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-lg border border-[#22CCEE] px-3 py-2 text-xs font-semibold text-[#0E7090] hover:bg-[#22CCEE]/10"
                  @click="onPlaceFanClipsOrder"
                >
                  New clips order
                </button>
              </div>
            </div>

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
          </div>

          <p
            v-if="flowNotice"
            class="rounded-lg border border-[#07F468]/40 bg-[#07F468]/10 px-3 py-2 text-sm text-[#067647]"
          >
            {{ flowNotice }}
          </p>
        </header>
        <CprCustomRequestOrdersTable
          v-if="tableRole && showOrdersChrome"
          class="w-full min-w-0"
          :role="tableRole"
          :flow="orderType"
          :rows="tableRows"
          @row-more-action="onRowMoreAction"
          @row-action="openOrder"
        />
      </div>

    </div>

    <Teleport to="body">
      <div
        v-if="isModel && showBlockedUsers"
        class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
        aria-hidden="true"
        @click="showBlockedUsers = false"
      />
    </Teleport>
    <BasePopup
      v-if="isModel"
      :model-value="showBlockedUsers"
      :popup-config="blockedUsersPopupConfig"
      @update:model-value="showBlockedUsers = $event"
    >
      <BlockUserPopup
        @close="showBlockedUsers = false"
        @back="showBlockedUsers = false"
      />
    </BasePopup>

    <CprOrderFilterDrawer
      v-if="isCompact && showOrdersChrome"
      v-model="filterDrawerOpen"
      v-model:status="statusTab"
      v-model:order-type="orderType"
      :status-options="filterStatusOptions"
      :sort-options="filterSortOptions"
      @reset="resetOrderFilters"
    />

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
        class="max-md:max-w-none"
        :items="createOrderPricingItems"
        :adjustment="t('customRequest.copy.p242')"
        :total="t('customRequest.copy.p243')"
        @cancel="showCreateOrder = false"
        @create="onCreateOrderConfirm"
      />
    </BasePopup>

    <CprPurchaseFlowPopup
      v-if="purchaseOpen"
      v-model="purchaseOpen"
      :product="purchaseProduct"
      :preset="purchasePreset"
      :order-id="purchaseRow?.id || ''"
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

    <Teleport to="body">
      <div
        class="pointer-events-none fixed top-2 right-0 z-[30000] flex w-full max-w-[29rem] flex-col gap-2 px-2 sm:right-2 sm:px-0 md:max-w-[28.8125rem]"
      >
        <TransitionGroup
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-300 ease-[cubic-bezier(1,0.5,0.8,1)]"
          enter-from-class="translate-x-5 opacity-0"
          leave-to-class="translate-x-5 opacity-0"
        >
          <div
            v-for="toast in roleToasts"
            :key="toast.id"
            class="pointer-events-auto w-full"
          >
            <NotificationCard
              theme="cprOrderAlert"
              :variant="toastView(toast).variant"
              :title="toastView(toast).title"
              :description="toastView(toast).description"
              :icon="toastView(toast).icon"
              :badge-icon="toastView(toast).avatar ? '' : toastView(toast).badgeIcon"
              :closable="true"
              @close="dismissToast(toast.id)"
            >
              <template v-if="toastView(toast).avatar" #icon>
                <div class="relative size-10 shrink-0">
                  <img :src="toastView(toast).avatar" alt="" class="size-10 rounded-full object-cover" />
                  <div
                    class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg"
                    :class="toastView(toast).badgeClass"
                  >
                    <img :src="toastView(toast).badgeIcon" alt="" class="size-4" :class="toastView(toast).badgeIconClass" />
                  </div>
                </div>
              </template>
              <template #actions>
                <div class="flex w-full items-end justify-between pt-2">
                  <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
                  <DashboardPrimaryButton
                    :theme="toastView(toast).linkTheme"
                    :text="toastView(toast).linkText"
                    :wrapper-overrides="toastBtnWrappers"
                    @click="onToastViewDetail(toast)"
                  >
                    <template #rightIcon>
                      <svg class="size-4 shrink-0 text-current" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </template>
                  </DashboardPrimaryButton>
                </div>
              </template>
            </NotificationCard>
          </div>
        </TransitionGroup>
      </div>
    </Teleport>
  </DashboardSharedTwoColLayout>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import breakpoints from '@/composables/breakpoints.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/useAuthStore.js';
import { useCprLiveOrdersStore } from '@/stores/useCprLiveOrdersStore.js';
import DashboardSharedTwoColLayout from '@/templates/dashboard/shared/DashboardSharedTwoColLayout.vue';
import Heading from '@/components/ui/typography/Heading.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import CprCustomRequestOrdersTable from '@/dev/components/cpr-components/CprCustomRequestOrdersTable.vue';
import CprCustomRequestSetting from '@/dev/templates/CPR/CprCustomRequestSetting.vue';
import CprOrderTypeDropdown from '@/dev/components/cpr-components/CprOrderTypeDropdown.vue';
import CprOrderStatusTabs from '@/dev/components/cpr-components/CprOrderStatusTabs.vue';
import CprOrderFilterDrawer from '@/dev/components/cpr-components/CprOrderFilterDrawer.vue';
import BlockUserPopup from '@/dev/components/cpr-components/BlockUserPopup.vue';
import RequestDeclineOrderConfirmPopup from '@/dev/components/cpr-components/RequestDeclineOrderConfirmPopup.vue';
import BlockUserFromPopup from '@/dev/components/cpr-components/BlockUserFromPopup.vue';
import CprReportLoggedInPopup from '@/dev/components/cpr-components/CprReportLoggedInPopup.vue';
import CprOrderDetailPopup from '@/dev/components/cpr-components/CprOrderDetailPopup.vue';
import CreateOrderPopup from '@/dev/components/cpr-components/CreateOrderPopup.vue';
import CprPurchaseFlowPopup from '@/dev/components/cpr-components/CprPurchaseFlowPopup.vue';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';
import { getDemoOrderRows } from '@/dev/components/cpr-components/cprCustomRequestOrdersTable.config.js';
import { setCheckoutMockScenario } from '@/dev/utils/checkout/checkoutMockApi.js';
import { useCprMobileHeader } from '@/composables/useCprMobileHeader.js';
import { CPR_SETTING_STEP } from '@/dev/utils/customRequest/customRequestSetting.flow.js';

const { t } = useI18n();
const authStore = useAuthStore();
const liveOrders = useCprLiveOrdersStore();
const showBlockedUsers = ref(false);

const showSetting = ref(false);
const settingStep = ref(CPR_SETTING_STEP.list);
const filterDrawerOpen = ref(false);
const isCompact = computed(() => breakpoints.state.mobile);
const blockedUsersPopupConfig = computed(() => {
  // Below 768 the list rises from the bottom, above the setting drawer.
  if (isCompact.value) {
    return createDashboardSidebarSlideInConfig({
      from: 'bottom',
      offset: '0px',
      width: '100%',
      height: 'auto',
      maxHeight: '90vh',
      shouldShowOverlay: false,
      shouldCloseOnOutsideClick: false,
      shouldCloseOnEscape: true,
      shouldLockBodyScroll: true,
      scrollable: true,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 22100,
    });
  }

  return {
    actionType: 'popup',
    position: 'center',
    customEffect: 'instant',
    speed: '0ms',
    closeSpeed: '0ms',
    closeEffect: 'instant',
    shouldShowOverlay: false,
    forceZIndex: 22100,
    shouldCloseOnOutsideClick: false,
    shouldCloseOnEscape: true,
    shouldLockBodyScroll: true,
    scrollable: true,
    width: '801px',
    height: { default: 'auto' },
    maxHeight: { default: '90vh' },
  };
});
const settingEditFullWidth = computed(() => (
  isCompact.value && showSetting.value && settingStep.value !== CPR_SETTING_STEP.list
));
const showOrdersChrome = computed(() => {
  if (!showSetting.value) return true;
  // Compact list stays on the orders page; the setting opens as a bottom drawer.
  return isCompact.value && settingStep.value === CPR_SETTING_STEP.list;
});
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

const createOrderPopupConfig = computed(() => {
  // Below 768: confirm sheet rises from the bottom at full width.
  if (isCompact.value) {
    return createDashboardSidebarSlideInConfig({
      from: 'bottom',
      offset: '0px',
      width: '100%',
      height: 'auto',
      maxHeight: '100%',
      shouldShowOverlay: false,
      shouldCloseOnOutsideClick: false,
      shouldCloseOnEscape: true,
      shouldLockBodyScroll: true,
      scrollable: true,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 23000,
    });
  }

  return {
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
    width: '555px',
    height: { default: 'auto' },
    maxHeight: { default: '90vh' },
  };
});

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
const { openSettingTick } = useCprMobileHeader();

watch(openSettingTick, (tick) => {
  if (tick > 0 && isModel.value) openSetting();
});

onMounted(() => {
  liveOrders.ensureSeed();
  liveOrders.hydrateFromStorage();
});

onBeforeUnmount(() => {
  clipApproveTimers.forEach((timer) => clearTimeout(timer));
  clipApproveTimers.clear();
});

const liveRows = computed(() => {
  // Track Pinia orders so model→fan status updates re-render the table.
  void liveOrders.orders;
  return liveOrders.rowsFor(tableRole.value, 'all');
});

function showNotice(message) {
  flowNotice.value = message;
  window.clearTimeout(showNotice._timer);
  showNotice._timer = window.setTimeout(() => {
    flowNotice.value = '';
  }, 4000);
}

function openSetting() {
  settingStep.value = CPR_SETTING_STEP.list;
  showSetting.value = true;
}

function closeSetting() {
  showSetting.value = false;
  settingStep.value = CPR_SETTING_STEP.list;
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
  const flowLabel = row?.flow === 'clips' ? 'Clips' : 'Kinks';
  return {
    id: row?.id || 'cpr-kinks',
    title: `Custom ${flowLabel} ${row?.orderId || '#123456'}`,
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
  termsAgreed: true,
};

function openPurchase(row) {
  setCheckoutMockScenario('success');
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
  if (row) {
    setRowStatus(row, 'pendingPayment', 'none');
    liveOrders.pushToast({
      role: 'fan',
      type: 'orderConfirmed',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
  }
  showNotice('Order confirmed. Fan should see Pending Payment + Pay Now.');
}

function onPurchasePaid() {
  const row = purchaseRow.value;
  purchaseOpen.value = false;
  if (row?.id) {
    const nextStatus = row.flow === 'clips' ? 'pendingUpload' : 'pendingShipping';
    liveOrders.setStatus(row.id, nextStatus);
    liveOrders.pushToast({
      role: 'model',
      type: 'fanPaid',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    syncActiveOrder(row.id);
    const next = liveRows.value.find((item) => item.id === row.id);
    const modelAction = row.flow === 'clips' ? 'uploadClip' : 'addTracking';
    activeOrder.value = next || {
      ...row,
      statusKey: nextStatus,
      action: tableRole.value === 'model' ? modelAction : 'none',
    };
  }
  purchaseRow.value = null;
  showNotice(
    row?.flow === 'clips'
      ? 'Payment received. Model should upload clip.'
      : 'Payment received. Model should add tracking.',
  );
}

function openOrder(payload) {
  const row = payload?.row || payload;
  if (!row) return;
  const action = payload?.action || row.action;
  orderSubstep.value = action === 'addTracking'
    ? 'addTracking'
    : action === 'uploadClip'
      ? 'uploadClip'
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

function setRowStatus(row, statusKey, action = 'none', orderId = '', extra = {}) {
  const id = resolveLiveOrderId(row, orderId);
  if (!id) return;
  if (String(id).startsWith('live-')) {
    liveOrders.setStatus(id, statusKey, extra);
    syncActiveOrder(id);
    return;
  }
  orderStatusOverrides.value = {
    ...orderStatusOverrides.value,
    [id]: { statusKey, action, ...extra },
  };
  if (activeOrder.value?.id === id) {
    activeOrder.value = { ...activeOrder.value, statusKey, action, ...extra };
  }
}

function onOrderStatusChange({
  statusKey,
  action,
  orderId,
  tracking,
  clip,
  disputePhase,
  cancelReason,
}) {
  const row = activeOrder.value
    || liveRows.value.find((item) => item.id === orderId)
    || { id: orderId };
  const extra = {
    ...(tracking ? { tracking } : {}),
    ...(clip ? { clip } : {}),
    ...(disputePhase !== undefined ? { disputePhase } : {}),
    ...(cancelReason !== undefined ? { cancelReason } : {}),
  };
  // Fan started dispute → status In Dispute (stays under In Progress) + model toast
  if (action === 'disputeStarted') {
    setRowStatus(row, 'inDispute', 'none', orderId, { disputePhase: '' });
    liveOrders.pushToast({
      role: 'model',
      type: 'disputeStarted',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    showNotice('Order moved to In Dispute (In Progress). Model toast queued.');
    return;
  }
  if (action === 'disputeResolved') {
    // Back to Complete — hide Start Dispute CTA forever for this order
    const id = resolveLiveOrderId(row, orderId);
    setRowStatus(row, 'complete', 'none', orderId, {
      disputeResolved: true,
      disputePhase: '',
    });
    // Force active row flag immediately (don't wait on liveRows recompute)
    if (activeOrder.value?.id === id) {
      activeOrder.value = {
        ...activeOrder.value,
        statusKey: 'complete',
        action: 'none',
        disputeResolved: true,
        disputePhase: '',
      };
    }
    liveOrders.pushToast({
      role: 'model',
      type: 'disputeResolved',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    showNotice('Dispute resolved → Complete (no dispute warning again).');
    return;
  }

  setRowStatus(row, statusKey, action, orderId, extra);
  if (statusKey === 'pendingPayment') {
    liveOrders.pushToast({
      role: 'fan',
      type: 'orderConfirmed',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    showNotice('Order confirmed. Fan should see Pending Payment + Pay Now.');
  } else if (statusKey === 'reviewing') {
    liveOrders.pushToast({
      role: 'fan',
      type: 'clipUploaded',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    showNotice('Clip uploaded. Fan should see on-the-way toast.');
    // TEMP demo only — auto-approve reviewing → complete after 3s (replace with real review later)
    scheduleClipAutoApprove(row);
  } else if (statusKey === 'complete') {
    if (row.flow !== 'clips') {
      liveOrders.pushToast({
        role: 'fan',
        type: 'orderShipped',
        orderId: row.id,
        orderLabel: row.orderId || '',
      });
      showNotice('Tracking saved. Order marked complete.');
    } else {
      showNotice('Clips order marked complete.');
    }
  } else if (statusKey === 'declined') {
    showNotice('Order declined.');
  } else if (statusKey === 'inDispute' && disputePhase === 'waiting') {
    liveOrders.pushToast({
      role: 'model',
      type: 'deadlineExtended',
      orderId: row.id,
      orderLabel: row.orderId || '',
    });
    showNotice('Fan chose Wait. Model can add tracking again.');
  } else if (statusKey === 'cancelled' && cancelReason === 'notFulfilledOnTime') {
    showNotice('Refund requested. Order cancelled (not fulfilled on time).');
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
  liveOrders.pushToast({
    role: 'model',
    type: 'newOrder',
    orderId: order.id,
    orderLabel: order.orderId || '',
  });
  showNotice(`Kinks order ${order.orderId} placed. Model can confirm.`);
}

function onPlaceFanClipsOrder() {
  const order = liveOrders.placeFanClipsOrder();
  liveOrders.pushToast({
    role: 'model',
    type: 'newOrder',
    orderId: order.id,
    orderLabel: order.orderId || '',
  });
  showNotice(`Clips order ${order.orderId} placed. Model can confirm.`);
}

const icons = useCprSrcMap({
  settings: 'settings-02.svg',
  blocked: 'order-more-user-x-02.svg',
  search: 'search-sm.svg',
  avatar: 'avatar-mangoes.png',
  hourglassCyan: 'hourglass-cyan.svg',
  checkBadge: 'check-badge.svg',
  faceHappy: 'face-happy.svg',
  faceSad: 'face-sad.svg',
  infoSquare: 'info-square.svg',
  alertTriangle: 'alert-triangle.svg',
  kinksBadge: 'kinks-badge.svg',
  creditCardUp: 'credit-card-up.svg',
  uploadCloud01: 'upload-cloud-01.svg',
  messageAlert: 'chat-message-alert.svg',
  chatHandshake: 'chat-message-badge.svg',
});

/** TEMP: reviewing → complete after 3s. Change / remove when real approval lands. */
const CLIP_AUTO_APPROVE_MS = 3000;
const clipApproveTimers = new Map();

function clearClipAutoApprove(orderId) {
  const timer = clipApproveTimers.get(orderId);
  if (timer != null) {
    clearTimeout(timer);
    clipApproveTimers.delete(orderId);
  }
}

function scheduleClipAutoApprove(row) {
  const id = row?.id;
  if (!id) return;
  const live = liveOrders.orders.find((item) => item.id === id);
  if ((live?.flow || row.flow) !== 'clips') return;

  clearClipAutoApprove(id);
  const timer = window.setTimeout(() => {
    clipApproveTimers.delete(id);
    const current = liveOrders.orders.find((item) => item.id === id);
    if (!current || current.statusKey !== 'reviewing') return;

    liveOrders.setStatus(id, 'complete');
    syncActiveOrder(id);
    liveOrders.pushToast({
      role: 'model',
      type: 'clipApproved',
      orderId: id,
      orderLabel: current.orderId || '',
    });
    liveOrders.pushToast({
      role: 'fan',
      type: 'clipAvailable',
      orderId: id,
      orderLabel: current.orderId || '',
    });
    showNotice('TEMP: clip auto-approved after 3s → Complete (change later).');
  }, CLIP_AUTO_APPROVE_MS);
  clipApproveTimers.set(id, timer);
}

const toastBtnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const roleToasts = computed(() => {
  void liveOrders.toasts;
  return liveOrders.toastsFor(tableRole.value);
});

function toastView(toast) {
  if (toast.type === 'newOrder') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p174'),
      description: t('customRequest.copy.p175'),
      icon: '',
      avatar: icons.value.avatar,
      badgeClass: 'bg-[#22CCEE]',
      badgeIcon: icons.value.kinksBadge,
      badgeIconClass: 'brightness-0 invert',
      linkTheme: 'cprToastLinkNotice',
      linkText: t('customRequest.copy.p093'),
    };
  }
  if (toast.type === 'deadlineExtended') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p636'),
      description: t('customRequest.copy.p637'),
      icon: icons.value.hourglassCyan,
      avatar: '',
      linkTheme: 'cprToastLinkNotice',
      linkText: t('customRequest.copy.p102'),
    };
  }
  if (toast.type === 'orderConfirmed') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p216'),
      description: t('customRequest.copy.p217'),
      icon: '',
      avatar: icons.value.avatar,
      badgeClass: 'bg-[#22CCEE]',
      badgeIcon: icons.value.checkBadge,
      badgeIconClass: 'brightness-0 invert',
      linkTheme: 'cprToastLinkNotice',
      linkText: t('customRequest.copy.p096'),
    };
  }
  if (toast.type === 'fanPaid') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p218'),
      description: t('customRequest.copy.p219'),
      icon: '',
      avatar: icons.value.avatar,
      badgeClass: 'bg-[#22CCEE]',
      badgeIcon: icons.value.creditCardUp,
      badgeIconClass: '',
      linkTheme: 'cprToastLinkNotice',
      linkText: t('customRequest.copy.p095'),
    };
  }
  if (toast.type === 'clipUploaded') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p638'),
      description: t('customRequest.copy.p158'),
      icon: '',
      avatar: icons.value.avatar,
      badgeClass: 'bg-[#22CCEE]',
      badgeIcon: icons.value.uploadCloud01,
      badgeIconClass: 'brightness-0 invert',
      linkTheme: 'cprToastLinkNotice',
      linkText: t('customRequest.copy.p095'),
    };
  }
  if (toast.type === 'orderShipped') {
    return {
      variant: 'success-teal',
      title: t('customRequest.copy.p626'),
      description: t('customRequest.copy.p627'),
      icon: icons.value.faceHappy,
      badgeIcon: icons.value.infoSquare,
      avatar: '',
      linkTheme: 'cprToastLinkSuccess',
      linkText: t('customRequest.copy.p095'),
    };
  }
  // Model — clip approved (Figma 14:189952)
  if (toast.type === 'clipApproved') {
    return {
      variant: 'success-teal',
      title: t('customRequest.copy.p220'),
      description: '',
      icon: icons.value.faceHappy,
      badgeIcon: icons.value.infoSquare,
      avatar: '',
      linkTheme: 'cprToastLinkSuccess',
      linkText: t('customRequest.copy.p095'),
    };
  }
  // Fan — clip available after approve (Figma 14:190041)
  if (toast.type === 'clipAvailable') {
    return {
      variant: 'success-teal',
      title: t('customRequest.copy.p643'),
      description: '',
      icon: icons.value.faceHappy,
      badgeIcon: icons.value.infoSquare,
      avatar: '',
      linkTheme: 'cprToastLinkSuccess',
      linkText: t('customRequest.copy.p095'),
    };
  }
  // Model — pending upload overdue (Figma 14:190045)
  if (toast.type === 'clipUploadOverdue') {
    return {
      variant: 'error',
      title: t('customRequest.copy.p183'),
      description: t('customRequest.copy.p184'),
      icon: icons.value.faceSad,
      badgeIcon: icons.value.alertTriangle,
      avatar: '',
      linkTheme: 'cprToastLinkError',
      linkText: t('customRequest.copy.p095'),
    };
  }
  // Fan — model missed upload deadline (Figma 14:190045)
  if (toast.type === 'clipUploadFailed') {
    return {
      variant: 'error',
      title: t('customRequest.copy.p221'),
      description: t('customRequest.copy.p222'),
      icon: icons.value.faceSad,
      badgeIcon: icons.value.alertTriangle,
      avatar: '',
      linkTheme: 'cprToastLinkError',
      linkText: t('customRequest.copy.p099'),
    };
  }
  // Model — fan started dispute (Figma 13:145814)
  if (toast.type === 'disputeStarted') {
    return {
      variant: 'warning',
      title: t('customRequest.copy.p661'),
      description: '',
      icon: icons.value.messageAlert || icons.value.faceSad,
      badgeIcon: icons.value.alertTriangle,
      avatar: '',
      linkTheme: 'cprToastLinkError',
      linkText: t('customRequest.copy.p102'),
    };
  }
  // Model — fan marked dispute resolved (Figma 14:180617)
  if (toast.type === 'disputeResolved') {
    return {
      variant: 'success-teal',
      title: `${t('customRequest.copy.p377')} ${t('customRequest.copy.p378')}`,
      description: '',
      icon: '',
      avatar: icons.value.avatar,
      badgeClass: 'bg-[#2ed3b7]',
      badgeIcon: icons.value.chatHandshake || icons.value.checkBadge,
      badgeIconClass: 'brightness-0 invert',
      linkTheme: 'cprToastLinkSuccess',
      linkText: t('customRequest.copy.p102'),
    };
  }
  return {
    variant: 'notice',
    title: '',
    description: '',
    icon: '',
    badgeIcon: '',
    avatar: '',
    linkTheme: 'cprToastLinkNotice',
    linkText: t('customRequest.copy.p095'),
  };
}

function dismissToast(id) {
  liveOrders.dismissToast(id);
}

function onToastViewDetail(toast) {
  const row = liveRows.value.find((item) => item.id === toast.orderId);
  dismissToast(toast.id);
  if (row) openOrder({ row, action: 'viewOrder' });
}

const closedStatuses = ['complete', 'cancelled', 'declined'];

function isShippedOrder(row) {
  return row.statusKey === 'complete';
}

const searchedRows = computed(() => {
  if (!tableRole.value) return [];

  // Phase 1: live kinks flow rows (+ any restored static demo rows if flag on)
  const staticRows = ['kinks', 'clips'].flatMap((flow) =>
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

const orderRows = computed(() => {
  if (orderType.value === 'all') return searchedRows.value;
  return searchedRows.value.filter((row) => row.flow === orderType.value);
});

watch(liveRows, (rows) => {
  if (!activeOrder.value) return;
  const next = rows.find((row) => row.id === activeOrder.value.id);
  if (next) activeOrder.value = next;
});

watch(tableRole, () => {
  liveOrders.hydrateFromStorage();
});

function statusCounts(rows) {
  const canceled = rows.filter((row) => row.statusKey === 'cancelled' || row.statusKey === 'declined').length;
  const completed = rows.filter((row) => isShippedOrder(row)).length;
  const progress = rows.filter((row) => !closedStatuses.includes(row.statusKey)).length;
  return { progress, completed, canceled, all: rows.length };
}

const statusTabs = computed(() => {
  const counts = statusCounts(orderRows.value);
  return [
    { id: 'progress', label: t('customRequest.copy.p503'), count: counts.progress },
    { id: 'completed', label: t('customRequest.copy.p504'), count: counts.completed },
    { id: 'canceled', label: t('customRequest.copy.p505'), count: counts.canceled },
    { id: 'all', label: t('customRequest.copy.p506'), count: counts.all },
  ];
});

const filterStatusOptions = computed(() => {
  const counts = statusCounts(orderRows.value);
  return [
    { value: 'progress', label: t('customRequest.copy.p503'), count: counts.progress },
    { value: 'completed', label: t('customRequest.copy.p504'), count: counts.completed },
    { value: 'canceled', label: t('customRequest.copy.p505'), count: counts.canceled },
    { value: 'all', label: t('customRequest.copy.p506'), count: counts.all },
  ];
});

const filterSortOptions = computed(() => {
  const rows = searchedRows.value;
  const inStatus = (list) => {
    if (statusTab.value === 'completed') return list.filter((row) => isShippedOrder(row));
    if (statusTab.value === 'canceled') {
      return list.filter((row) => row.statusKey === 'cancelled' || row.statusKey === 'declined');
    }
    if (statusTab.value === 'progress') {
      return list.filter((row) => !closedStatuses.includes(row.statusKey));
    }
    return list;
  };
  const scoped = inStatus(rows);
  return [
    { value: 'all', label: t('customRequest.orders.filter.all'), count: scoped.length },
    { value: 'kinks', label: t('customRequest.orders.filter.kinks'), count: scoped.filter((row) => row.flow === 'kinks').length },
    { value: 'clips', label: t('customRequest.orders.filter.clips'), count: scoped.filter((row) => row.flow === 'clips').length },
  ];
});

function toggleFilterDrawer() {
  filterDrawerOpen.value = !filterDrawerOpen.value;
}

function resetOrderFilters() {
  statusTab.value = 'progress';
  orderType.value = 'all';
}

watch(isCompact, (compact) => {
  if (!compact) filterDrawerOpen.value = false;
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
