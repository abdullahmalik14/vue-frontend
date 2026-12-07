<template>
  <!-- CPR main orders table — Model/Fan × Kinks/Clips (Figma 14:176079 / 358 / 696 / 962) -->
  <div class="cpr-orders-table w-full min-w-0">
    <!-- Below xs-small (375px) — card list (Figma 14:153492) + swipe actions (14:153537) -->
    <div class="flex flex-col gap-1.5 bg-[#EAECF0] py-1 xs-small:hidden dark:bg-[#0C111D]">
      <article
        v-for="row in tableRows"
        :key="row.id"
        class="relative touch-pan-y overflow-hidden border-l-2 border-solid bg-white dark:bg-[#181a1b]"
        :class="mobileBorderClass"
        @touchstart.passive="onSwipeStart($event, row)"
        @touchmove="onSwipeMove"
        @touchend="onSwipeEnd"
        @touchcancel="onSwipeEnd"
      >
        <div class="absolute inset-0 flex">
          <button
            type="button"
            class="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 bg-white px-2.5 py-[9px] dark:bg-[#181a1b]"
            @click="onSwipeAction('requestDecline', row)"
          >
            <img
              :src="swipeIcons.decline"
              alt=""
              class="size-8 shrink-0 object-contain"
            />
            <span class="text-center text-sm font-semibold leading-5 text-[#FF4405]">
              Request decline order
            </span>
          </button>
          <button
            type="button"
            class="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 bg-[#FF4405] px-2.5 py-[9px]"
            @click="onSwipeAction('blockUser', row)"
          >
            <img
              :src="swipeIcons.block"
              alt=""
              class="size-8 shrink-0 object-contain brightness-0 invert"
            />
            <span class="text-center text-sm font-semibold leading-5 text-white">
              Block user
            </span>
          </button>
        </div>

        <div
          class="relative w-full overflow-hidden bg-white dark:bg-[#181a1b]"
          :class="drag.dragging && drag.id === row.id ? '' : 'transition-transform duration-200 ease-out'"
          :style="{ transform: cardShift(row) }"
        >
          <div class="flex flex-col gap-2 px-2 pt-3">
            <div class="flex items-start gap-2.5">
              <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                <div class="flex items-center gap-1">
                  <img :src="flowTheme.icon" alt="" class="size-4 shrink-0 object-contain" />
                  <span class="text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]">
                    {{ flowTheme.label }}
                  </span>
                  <span class="text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]">
                    {{ row.orderId }}
                  </span>
                </div>
                <div class="flex items-center gap-[5px]">
                  <img
                    :src="partyAvatar"
                    alt=""
                    class="size-5 shrink-0 rounded-full border border-black/[0.08] object-cover"
                  />
                  <span class="truncate text-xs leading-[18px] text-[#344054] dark:text-[#bdb8af]">
                    {{ row.partyHandle }}
                  </span>
                </div>
              </div>
              <div v-if="statusFor(row)" class="flex h-6 shrink-0">
                <div
                  class="flex items-center justify-center p-1 backdrop-blur-[10px]"
                  :style="{ backgroundColor: statusFor(row).iconBg }"
                >
                  <img
                    :src="statusFor(row).icon"
                    alt=""
                    class="size-4 object-contain"
                    :class="statusIconClass(statusFor(row).iconMode)"
                  />
                </div>
                <div class="flex h-6 items-center bg-black px-1.5 py-0.5 backdrop-blur-[10px]">
                  <span
                    class="whitespace-nowrap text-xs font-medium leading-[18px]"
                    :style="{ color: statusFor(row).textColor }"
                  >
                    {{ statusFor(row).label }}
                  </span>
                </div>
              </div>
            </div>

            <div class="flex items-start justify-between gap-3">
              <div class="flex flex-col">
                <span class="text-xs font-medium leading-[18px] text-[#667085]">Create Date</span>
                <span class="text-xs leading-[18px] text-[#667085]">{{ row.createDate }}</span>
              </div>
              <div v-if="!isDeadlineDash(row)" class="flex flex-col items-end">
                <span class="text-xs font-medium leading-[18px] text-[#667085]">Deadline</span>
                <span
                  class="text-xs leading-[18px]"
                  :style="{ color: deadlinePrimaryColor(row) }"
                >
                  {{ row.deadline }}
                </span>
                <span
                  v-if="row.deadlineMeta"
                  class="text-xs leading-[18px]"
                  :style="{ color: deadlineMetaColor(row) }"
                >
                  {{ row.deadlineMeta }}
                </span>
              </div>
            </div>
          </div>

          <div
            class="flex items-end justify-between gap-2 pl-2"
            :class="isFlushMobileAction(row) ? 'pt-2' : 'py-2'"
          >
            <div class="flex min-w-0 items-center gap-2" :class="isFlushMobileAction(row) ? 'pb-2' : ''">
              <button
                v-if="row.chat"
                type="button"
                class="relative inline-flex size-7 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                :aria-label="chatAriaLabel"
              >
                <img
                  :src="row.chatAlert ? assets.chatDispute : assets.chatRow"
                  alt=""
                  class="size-7 object-contain"
                />
                <span
                  v-if="row.chatDot"
                  class="cpr-orders-table__notify-dot"
                  :style="{ backgroundColor: orderNotificationDotColor }"
                />
              </button>
              <span class="truncate text-base font-bold leading-6 text-[#0C111D] dark:text-[#dbd8d3]">
                USD$ {{ row.total }}
              </span>
            </div>
            <div class="shrink-0 self-end">
              <div
                v-if="row.action === 'waitResponse'"
                class="inline-flex items-center gap-1 pr-2 text-xs font-medium"
                :style="{ color: orderDeadlineDangerText }"
              >
                <img :src="assets.hourglassWait" alt="" class="size-4" />
                <span class="truncate">{{ row.waitLabel }}</span>
              </div>
              <div v-else-if="actionConfig(row)" :class="actionConfig(row).wrapper">
                <DashboardPrimaryButton
                  :theme="actionConfig(row).theme"
                  :text="actionConfig(row).text"
                  :left-icon="actionConfig(row).leftIcon"
                  :right-icon="actionConfig(row).rightIcon"
                  :left-icon-class="actionConfig(row).leftIconClass"
                  :right-icon-class="actionConfig(row).rightIconClass"
                />
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div class="hidden min-w-0 xs-small:block">
    <FlexTable
      :columns="columns"
      :rows="tableRows"
      row-key="id"
      :theme="tableTheme"
      enable-lg-horizontal-scroll
    >
      <template #header.order="{ col }">
        <div class="flex min-h-[42px] w-full items-center pl-3 pr-2">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.party="{ col }">
        <div class="flex min-h-[42px] w-full items-center px-2">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.status="{ col }">
        <div class="flex min-h-[42px] w-full items-center pl-2 pr-1">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.deadline="{ col }">
        <div class="flex min-h-[42px] w-full items-center pl-1 pr-2">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.createDate="{ col }">
        <div class="flex min-h-[42px] w-full items-center px-2">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.total="{ col }">
        <div class="flex min-h-[42px] w-full items-center px-2">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.action>
        <span class="sr-only">Action</span>
      </template>

      <template #header.utilities>
        <span class="sr-only">More</span>
      </template>

      <template #cell.order="{ row }">
        <div class="flex h-14 w-full min-w-0 items-stretch">
          <div
            class="flex w-[3.25rem] shrink-0 items-center justify-center p-2.5 md:w-14"
            :class="flowTheme.stripClass"
          >
            <img
              :src="flowTheme.icon"
              alt=""
              class="size-[30px] shrink-0 object-contain"
            />
          </div>
          <div class="flex min-w-0 flex-1 flex-col justify-center gap-0 px-2 py-1.5">
            <span
              class="w-full truncate text-xs font-semibold leading-[18px]"
              :style="{ color: flowTheme.textColor }"
            >
              {{ flowTheme.label }}
            </span>
            <span
              class="w-full truncate text-xs font-normal leading-[18px]"
              :style="{ color: flowTheme.textColor }"
            >
              {{ row.orderId }}
            </span>
          </div>
        </div>
      </template>

      <template #cell.party="{ row }">
        <div class="flex h-14 w-full min-w-0 items-center gap-1.5 px-2">
          <img
            :src="partyAvatar"
            alt=""
            class="size-5 shrink-0 rounded-full border border-black/[0.08] object-cover"
          />
          <span
            class="min-w-0 truncate text-xs font-normal leading-[18px] text-[#344054] dark:text-[#bdb8af]"
          >
            {{ row.partyHandle }}
          </span>
        </div>
      </template>

      <template #cell.status="{ row }">
        <div class="flex h-14 w-full items-center justify-start pl-2 pr-1">
          <div v-if="statusFor(row)" class="flex h-6 max-w-full shrink-0">
            <div
              class="flex items-center justify-center p-1 backdrop-blur-[10px]"
              :style="{ backgroundColor: statusFor(row).iconBg }"
            >
              <img
                :src="statusFor(row).icon"
                alt=""
                class="size-4 shrink-0 object-contain"
                :class="statusIconClass(statusFor(row).iconMode)"
              />
            </div>
            <div
              class="flex h-6 min-w-0 items-center bg-black px-1.5 py-0.5 backdrop-blur-[10px] dark:bg-[#181a1b]"
            >
              <span
                class="truncate whitespace-nowrap text-xs font-normal leading-[18px]"
                :style="{ color: statusFor(row).textColor }"
              >
                {{ statusFor(row).label }}
              </span>
            </div>
          </div>
        </div>
      </template>

      <template #cell.deadline="{ row }">
        <div class="flex h-14 w-full flex-col justify-center gap-0.5 pl-1 pr-2">
          <template v-if="isDeadlineDash(row)">
            <span
              class="text-[12.5px] font-normal leading-[17.8px]"
              :style="{ color: orderDeadlineDashText }"
            >
              -
            </span>
          </template>
          <template v-else>
            <span
              class="text-xs font-semibold leading-[18px]"
              :style="{ color: deadlinePrimaryColor(row) }"
            >
              {{ row.deadline }}
            </span>
            <span
              v-if="row.deadlineMeta"
              class="text-[12.5px] font-normal leading-[17.8px]"
              :style="{ color: deadlineMetaColor(row) }"
            >
              {{ row.deadlineMeta }}
            </span>
          </template>
        </div>
      </template>

      <template #cell.createDate="{ row }">
        <div class="flex h-14 w-full items-center px-2">
          <span class="text-xs leading-[18px] text-[#344054] dark:text-[#bdb8af]">
            {{ row.createDate }}
          </span>
        </div>
      </template>

      <template #cell.total="{ row }">
        <div class="flex h-14 w-full items-center px-2">
          <span
            class="text-xs font-semibold leading-[18px] text-[#0C111D] dark:text-[#dbd8d3]"
          >
            USD$ {{ row.total }}
          </span>
        </div>
      </template>

      <template #cell.action="{ row }">
        <div
          class="flex h-14 w-full min-w-0 items-center justify-end gap-2 px-2"
        >
          <template v-if="row.action === 'waitResponse'">
            <div
              class="inline-flex max-w-full items-center gap-1 text-xs font-medium leading-[18px]"
              :style="{ color: orderDeadlineDangerText }"
            >
              <img
                :src="assets.hourglassWait"
                alt=""
                class="size-4 shrink-0"
              />
              <span class="truncate">{{ row.waitLabel }}</span>
            </div>
          </template>

          <div
            v-else-if="actionConfig(row)"
            :class="actionConfig(row).wrapper"
            class="shrink-0"
          >
            <DashboardPrimaryButton
              :theme="actionConfig(row).theme"
              :text="actionConfig(row).text"
              :left-icon="actionConfig(row).leftIcon"
              :right-icon="actionConfig(row).rightIcon"
              :left-icon-class="actionConfig(row).leftIconClass"
              :right-icon-class="actionConfig(row).rightIconClass"
            />
          </div>
        </div>
      </template>

      <template #cell.utilities="{ row }">
        <div class="flex h-14 w-full items-center justify-end gap-3 pr-3">
          <button
            v-if="row.chat"
            type="button"
            class="relative inline-flex size-[21px] shrink-0 items-center justify-center border-0 bg-transparent p-0"
            :aria-label="chatAriaLabel"
          >
            <img
              :src="row.chatAlert ? assets.chatDispute : assets.chatRow"
              alt=""
              class="size-[21px] object-contain"
            />
            <span
              v-if="row.chatDot"
              class="cpr-orders-table__notify-dot"
              :style="{ backgroundColor: orderNotificationDotColor }"
              aria-hidden="true"
            />
          </button>
          <CprOrderRowMoreMenu
            :more-icon="assets.more"
            :more-aria-label="moreAriaLabel"
            @action="onRowMoreAction($event, row)"
          />
        </div>
      </template>
    </FlexTable>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import FlexTable from '@/components/ui/table/FlexTable.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import CprOrderRowMoreMenu from './CprOrderRowMoreMenu.vue';
import {
  orderTableAssets,
  getStatusVisual,
  getOrderTableColumns,
  getDemoOrderRows,
  flowVisual,
  orderDeadlineDangerText,
  orderDeadlinePrimaryText,
  orderDeadlineMetaText,
  orderDeadlineDashText,
  orderNotificationDotColor,
} from './cprCustomRequestOrdersTable.config.js';

const props = defineProps({
  role: {
    type: String,
    required: true,
    validator: (v) => ['model', 'fan'].includes(v),
  },
  flow: {
    type: String,
    required: true,
    validator: (v) => ['kinks', 'clips'].includes(v),
  },
  rows: {
    type: Array,
    default: null,
  },
});

const assets = orderTableAssets;

const linkArrowIconClass =
  'size-4 [filter:brightness(0)_saturate(100%)_invert(22%)_sepia(11%)_saturate(1594%)_hue-rotate(179deg)_brightness(93%)_contrast(86%)]';

/** Confirm — green offset on wrapper; green CTAs use shadow on theme */
const buttonWrappers = {
  ordersGreen: '',
  ordersConfirm:
    'group filter drop-shadow-[3px_3px_0px_#07F468] hover:drop-shadow-[3px_3px_0px_#000000]',
};

const columns = computed(() => getOrderTableColumns(props.role));

const flowTheme = computed(() => flowVisual[props.flow]);

const mobileBorderClass = computed(() =>
  props.flow === 'clips' ? 'border-l-[#22CCEE]' : 'border-l-[#FF4405]',
);

const swipeIcons = {
  decline: '/dev/cdn/custom-request/order-more-slash-circle-01.svg',
  block: '/dev/cdn/custom-request/order-more-user-x-02.svg',
};

const openRowId = ref(null);
/** Extra px so the green slant/shadow does not peek in from the left */
const SWIPE_OVERSHOOT = 20;
const drag = ref({
  id: null,
  dx: 0,
  dragging: false,
  width: 1,
  base: 0,
  startX: 0,
  startedOpen: false,
});

function openShift(width) {
  return -(width + SWIPE_OVERSHOOT);
}

function onSwipeStart(event, row) {
  const width = event.currentTarget.clientWidth || 1;
  const startedOpen = openRowId.value === row.id;
  const base = startedOpen ? openShift(width) : 0;
  drag.value = {
    id: row.id,
    dx: base,
    dragging: true,
    width,
    base,
    startX: event.touches[0].clientX,
    startedOpen,
  };
}

function onSwipeMove(event) {
  if (!drag.value.dragging) return;
  const next = drag.value.base + (event.touches[0].clientX - drag.value.startX);
  drag.value.dx = Math.max(openShift(drag.value.width), Math.min(0, next));
  if (Math.abs(drag.value.dx - drag.value.base) > 8 && event.cancelable) {
    event.preventDefault();
  }
}

function onSwipeEnd() {
  if (!drag.value.dragging) return;
  const { dx, width, base, id, startedOpen } = drag.value;
  const traveled = dx - base;
  if (startedOpen) {
    openRowId.value = traveled > 36 ? null : id;
  } else {
    openRowId.value = dx < -width * 0.3 ? id : null;
  }
  drag.value.dragging = false;
}

function cardShift(row) {
  if (drag.value.dragging && drag.value.id === row.id) {
    return `translateX(${drag.value.dx}px)`;
  }
  if (openRowId.value === row.id) return `translateX(calc(-100% - ${SWIPE_OVERSHOOT}px))`;
  return 'translateX(0)';
}

function isFlushMobileAction(row) {
  return ['confirmOrder', 'uploadClip', 'addTracking', 'payNow', 'requirements'].includes(row.action);
}

function onSwipeAction(action, row) {
  openRowId.value = null;
  emit('row-more-action', { action, row });
}

const partyAvatar = computed(() =>
  props.role === 'model' ? assets.avatarFan : assets.avatarCreator,
);

const tableRows = computed(() => {
  if (props.rows?.length) return props.rows;
  return getDemoOrderRows(props.role, props.flow);
});

const chatAriaLabel = 'Open order chat';
const moreAriaLabel = 'More actions';

const emit = defineEmits(['row-more-action']);

function onRowMoreAction(action, row) {
  emit('row-more-action', { action, row });
}

function statusFor(row) {
  return getStatusVisual(props.role, props.flow, row.statusKey);
}

function statusIconClass(iconMode) {
  if (iconMode === 'none') return '';
  if (iconMode === 'dark') return 'brightness-0 invert';
  return 'brightness-0';
}

function isDeadlineDash(row) {
  return (
    row.deadlineDisplay === 'dash' ||
    row.deadline === '—' ||
    row.deadline === '-'
  );
}

function deadlinePrimaryColor(row) {
  if (row.deadlineMetaTone === 'danger') return orderDeadlineDangerText;
  return orderDeadlinePrimaryText;
}

function deadlineMetaColor(row) {
  if (row.deadlineMetaTone === 'danger') return orderDeadlineDangerText;
  return orderDeadlineMetaText;
}

function actionConfig(row) {
  switch (row.action) {
    case 'confirmOrder':
      return {
        theme: 'cprOrdersTableConfirm',
        text: 'Confirm Order',
        leftIcon: assets.checkCircleBroken,
        wrapper: buttonWrappers.ordersConfirm,
      };
    case 'uploadClip':
      return {
        theme: 'cprOrdersTableGreen',
        text: 'Upload Clip',
        leftIcon: assets.uploadCloud,
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'addTracking':
      return {
        theme: 'cprOrdersTableGreen',
        text: 'Add Tracking Details',
        leftIcon: assets.mark,
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'viewClip':
      return {
        theme: 'cprViewClip',
        text: 'View Clip',
        rightIcon: assets.arrowUpRight,
        rightIconClass: linkArrowIconClass,
        wrapper: '',
      };
    case 'viewTracking':
      return {
        theme: 'cprStatusBeside',
        text: 'View Tracking Details',
        rightIcon: assets.arrowUpRight,
        rightIconClass: linkArrowIconClass,
        wrapper: '',
      };
    case 'payNow':
      return {
        theme: 'cprOrdersTableGreen',
        text: 'Pay Now',
        leftIcon: assets.wallet,
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'requirements':
      return {
        theme: 'cprOrdersTableRequirements',
        text: 'Requirements',
        leftIcon: assets.edit05,
        wrapper: '',
      };
    case 'actionRequired':
      return {
        theme: 'cprToastLinkError',
        text: 'Action Required',
        leftIcon: assets.messageAlert,
        wrapper: '',
      };
    default:
      return null;
  }
}

const tableTheme = {
  container:
    'relative w-full rounded-[5px] border-0 bg-transparent shadow-none',
  header: 'w-full bg-transparent',
  headerRow:
    'cpr-orders-ft-header flex w-full min-w-full items-center border-b border-[#667085] dark:border-[#655e53]',
  headerCell: 'flex min-h-[42px] min-w-0 items-center overflow-hidden',
  row: 'cpr-orders-ft-row flex w-full min-w-full min-h-14 items-stretch odd:bg-[rgba(242,244,247,0.5)] even:bg-[rgba(255,255,255,0.45)] dark:odd:bg-[#222526]/40 dark:even:bg-transparent',
  cell: 'flex min-h-14 items-stretch',
  footer: 'hidden',
};
</script>

<style scoped>
.cpr-orders-table {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

/* One column track for header + every row — content cannot change column width */
.cpr-orders-table :deep(.cpr-orders-ft-header),
.cpr-orders-table :deep(.cpr-orders-ft-row) {
  display: grid !important;
  grid-template-columns:
    11%
    13%
    10.5rem
    12%
    11%
    9%
    minmax(0, 1fr)
    4.5rem;
  width: 100%;
  min-width: 100%;
}

.cpr-orders-table :deep(.cpr-orders-ft-header > div),
.cpr-orders-table :deep(.cpr-orders-ft-row > div) {
  width: auto !important;
  max-width: none !important;
  min-width: 0 !important;
  flex: none !important;
}

/* Figma utilities — pink unread dot, top-right of icon */
.cpr-orders-table__notify-dot {
  position: absolute;
  right: 0;
  top: 0;
  height: 7px;
  width: 7px;
  border-radius: 9999px;
  transform: translate(35%, -35%);
  pointer-events: none;
}

</style>