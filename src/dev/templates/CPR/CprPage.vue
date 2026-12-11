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
              @click="showBlockedUsers = !showBlockedUsers"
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
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <CprOrderStatusTabs v-model="statusTab" />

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

      <BlockUserPopup
        v-if="isModel && !showSetting && showBlockedUsers"
        @close="showBlockedUsers = false"
        @back="showBlockedUsers = false"
      />

      <CprCustomRequestOrdersTable
        v-if="tableRole && !showSetting"
        :role="tableRole"
        :flow="orderType"
        :rows="tableRows"
        @row-more-action="onRowMoreAction"
      />
    </div>

    <RequestDeclineOrderConfirmPopup
      :model-value="activePopup === 'decline'"
      @update:model-value="onPopupVisibility"
      @cancel="closePopup"
      @confirm="closePopup"
    />
    <RequestDeclineOrderConfirmPopup
      :model-value="activePopup === 'cancel'"
      :title="t('customRequest.orders.cancelConfirm')"
      :confirm-text="t('customRequest.orders.menu.cancelOrder')"
      @update:model-value="onPopupVisibility"
      @cancel="closePopup"
      @confirm="closePopup"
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
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/useAuthStore.js';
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
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import { getDemoOrderRows } from '@/dev/components/cpr-components/cprCustomRequestOrdersTable.config.js';

const { t } = useI18n();
const authStore = useAuthStore();
const showBlockedUsers = ref(false);
const showSetting = ref(false);
const orderType = ref('all');
const statusTab = ref('progress');
const searchQuery = ref('');
const activePopup = ref('');
const activeRow = ref(null);

const blockTitle = computed(() => t('customRequest.orders.blockFrom', {
  handle: activeRow.value?.partyHandle || '',
}));

function closePopup() {
  activePopup.value = '';
  activeRow.value = null;
}

function onPopupVisibility(open) {
  if (!open) closePopup();
}

function onRowMoreAction({ action, row }) {
  activeRow.value = row;
  if (action === 'requestDecline') activePopup.value = 'decline';
  else if (action === 'blockUser') activePopup.value = 'block';
  else if (action === 'cancelOrder') activePopup.value = 'cancel';
  else if (action === 'report') activePopup.value = 'report';
  else activeRow.value = null;
}

const icons = useCprSrcMap({
  settings: 'settings-02.svg',
  blocked: 'order-more-user-x-02.svg',
  search: 'search-sm.svg',
});

const tableRole = computed(() => {
  const role = authStore.userRole;
  if (role === 'fan') return 'fan';
  if (role === 'creator' || role === 'model') return 'model';
  return null;
});

const isModel = computed(() => tableRole.value === 'model');

const closedStatuses = ['complete', 'cancelled', 'declined'];

const tableRows = computed(() => {
  if (!tableRole.value) return [];
  const flows = orderType.value === 'all' ? ['kinks', 'clips'] : [orderType.value];
  let rows = flows.flatMap((flow) =>
    getDemoOrderRows(tableRole.value, flow).map((row) => ({
      ...row,
      flow,
      id: `${flow}-${row.id}`,
    })),
  );

  const query = searchQuery.value.trim().toLowerCase();
  if (query) {
    rows = rows.filter((row) =>
      String(row.orderId || '').toLowerCase().includes(query)
      || String(row.partyHandle || '').toLowerCase().includes(query),
    );
  }

  if (statusTab.value === 'completed') return rows.filter((row) => row.statusKey === 'complete');
  if (statusTab.value === 'canceled') {
    return rows.filter((row) => row.statusKey === 'cancelled' || row.statusKey === 'declined');
  }
  if (statusTab.value === 'progress') {
    return rows.filter((row) => !closedStatuses.includes(row.statusKey));
  }
  return rows;
});
</script>
