<template>
  <!-- CPR main orders table — Model/Fan × Kinks/Clips (Figma 14:176079 / 358 / 696 / 962) -->
  <div data-component="cpr-custom-request-orders-table" class="cpr-orders-table w-full min-w-0">
    <!-- Below md (768px) — card list (Figma 14:153492 / M-767) + swipe actions (14:153537) -->
    <div class="flex flex-col gap-1.5 bg-[#eaecf0] md:hidden dark:bg-[#0C111D]">
      <article
        v-for="row in tableRows"
        :key="row.id"
        class="relative touch-pan-y overflow-hidden border-l-2 border-solid bg-white dark:bg-[#181a1b]"
        :class="mobileBorderClass(row)"
        @touchstart.passive="onSwipeStart($event, row)"
        @touchmove="onSwipeMove"
        @touchend="onSwipeEnd"
        @touchcancel="onSwipeEnd"
      >
        <div class="absolute inset-0 flex">
          <button
            v-for="action in swipeActions"
            :key="action.id"
            type="button"
            class="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 px-2.5 py-[9px]"
            :class="action.buttonClass"
            @click="onSwipeAction(action.id, row)"
          >
            <img
              :src="action.icon"
              alt=""
              class="size-8 shrink-0 object-contain"
              :class="action.iconClass"
            />
            <span
              class="text-center text-sm font-semibold leading-5"
              :class="action.textClass"
            >
              {{ action.label }}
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
                  <img :src="themeFor(row).icon" alt="" class="size-4 shrink-0 object-contain" />
                  <span class="text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]">
                    {{ themeFor(row).label }}
                  </span>
                  <span class="text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]">
                    {{ shownOrderId(row.orderId) }}
                  </span>
                </div>
                <div class="flex items-center gap-[5px]">
                  <img
                    :src="partyAvatar"
                    alt=""
                    class="size-5 shrink-0 rounded-full border border-black/[0.08] object-cover"
                  />
                  <span class="truncate text-xs leading-[18px] text-[#344054] dark:text-[#bdb8af]">
                    {{ shownHandle(row.partyHandle) }}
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
                <span class="text-xs font-medium leading-[18px] text-[#667085]">{{ t('customRequest.orders.columns.createDate') }}</span>
                <span class="text-xs leading-[18px] text-[#667085]">{{ shownDate(row.createDate) }}</span>
              </div>
              <div v-if="!isDeadlineDash(row)" class="flex flex-col items-end">
                <span class="text-xs font-medium leading-[18px] text-[#667085]">{{ t('customRequest.orders.columns.deadline') }}</span>
                <span
                  class="text-xs leading-[18px]"
                  :style="{ color: deadlinePrimaryColor(row) }"
                >
                  {{ shownDate(row.deadline) }}
                </span>
                <span
                  v-if="row.deadlineMeta"
                  class="whitespace-nowrap text-xs leading-[18px]"
                  :style="{ color: deadlineMetaColor(row) }"
                >
                  {{ shownDeadlineMeta(row.deadlineMeta) }}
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
                  :src="row.chatAlert ? src(assets.chatDispute) : src(assets.chatRow)"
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
                {{ t('customRequest.orders.currencyPrefix') }} {{ row.total }}
              </span>
            </div>
            <div class="shrink-0 self-end">
              <div
                v-if="row.action === 'waitResponse'"
                class="inline-flex items-center gap-1 pr-2 text-xs font-medium"
                :style="{ color: orderDeadlineDangerText }"
              >
                <img :src="src(assets.hourglassWait)" alt="" class="size-4" />
                <span class="truncate">{{ shownWait(row.waitLabel) }}</span>
              </div>
              <div v-else-if="actionConfig(row)" :class="actionConfig(row).wrapper">
                <DashboardPrimaryButton
                  :theme="actionConfig(row).theme"
                  :text="actionConfig(row).text"
                  :left-icon="actionConfig(row).leftIcon"
                  :right-icon="actionConfig(row).rightIcon"
                  :left-icon-class="actionConfig(row).leftIconClass"
                  :right-icon-class="actionConfig(row).rightIconClass"
                  @click="emit('row-action', { action: row.action, row })"
                />
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div class="hidden min-w-0 md:block">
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
        <span class="sr-only">{{ t('customRequest.copy.p469') }}</span>
      </template>

      <template #header.utilities>
        <span class="sr-only">{{ t('customRequest.copy.p470') }}</span>
      </template>

      <template #cell.order="{ row }">
        <div class="flex h-14 w-full min-w-0 items-stretch">
          <div
            class="flex w-[3.25rem] shrink-0 items-center justify-center p-2.5 md:w-14"
            :class="themeFor(row).stripClass"
          >
            <img
              :src="themeFor(row).icon"
              alt=""
              class="size-[30px] shrink-0 object-contain"
            />
          </div>
          <div class="flex min-w-0 flex-1 flex-col justify-center gap-0 px-2 py-1.5">
            <span
              class="w-full truncate text-xs font-semibold leading-[18px]"
              :style="{ color: themeFor(row).textColor }"
            >
              {{ themeFor(row).label }}
            </span>
            <span
              class="w-full truncate text-xs font-normal leading-[18px]"
              :style="{ color: themeFor(row).textColor }"
            >
              {{ shownOrderId(row.orderId) }}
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
            {{ shownHandle(row.partyHandle) }}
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
        <!-- Figma 14:176132 — complete: dark date + grey uploaded meta, single line -->
        <div class="flex h-14 w-full flex-col justify-center gap-0.5 overflow-visible pl-1 pr-2">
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
              class="whitespace-nowrap text-xs font-semibold leading-[18px]"
              :style="{ color: deadlinePrimaryColor(row) }"
            >
              {{ shownDate(row.deadline) }}
            </span>
            <span
              v-if="row.deadlineMeta"
              class="whitespace-nowrap text-[12.5px] font-normal leading-[17.8px]"
              :style="{ color: deadlineMetaColor(row) }"
            >
              {{ shownDeadlineMeta(row.deadlineMeta) }}
            </span>
          </template>
        </div>
      </template>

      <template #cell.createDate="{ row }">
        <div class="flex h-14 w-full items-center px-2">
          <span class="text-xs leading-[18px] text-[#344054] dark:text-[#bdb8af]">
            {{ shownDate(row.createDate) }}
          </span>
        </div>
      </template>

      <template #cell.total="{ row }">
        <div class="flex h-14 w-full items-center px-2">
          <span
            class="text-xs font-semibold leading-[18px] text-[#0C111D] dark:text-[#dbd8d3]"
          >
            {{ t('customRequest.orders.currencyPrefix') }} {{ row.total }}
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
                :src="src(assets.hourglassWait)"
                alt=""
                class="size-4 shrink-0"
              />
              <span class="truncate">{{ shownWait(row.waitLabel) }}</span>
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
              @click="emit('row-action', { action: row.action, row })"
            />
          </div>
        </div>
      </template>

      <template #cell.utilities="{ row }">
        <div class="flex h-14 w-full items-center justify-end gap-2 pr-2">
          <button
            v-if="row.chat"
            type="button"
            class="relative inline-flex size-[21px] shrink-0 items-center justify-center border-0 bg-transparent p-0"
            :aria-label="chatAriaLabel"
          >
            <img
              :src="row.chatAlert ? src(assets.chatDispute) : src(assets.chatRow)"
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
            :role="role"
            :more-icon="src(assets.more)"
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
import { useI18n } from 'vue-i18n';
import FlexTable from '@/components/ui/table/FlexTable.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import CprOrderRowMoreMenu from './CprOrderRowMoreMenu.vue';
import { cprSrc, useCprAssets } from './cprAssets.js';
import {
  orderTableAssets,
  orderStatusVisual,
  modelClipsStatusFigma,
  modelKinksStatusFigma,
  fanClipsStatusFigma,
  fanKinksStatusFigma,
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

const { t } = useI18n();

const cprUrls = useCprAssets([
  ...new Set([
    ...Object.values(orderTableAssets),
    ...Object.values(orderStatusVisual).map((item) => item.icon),
    ...Object.values(modelClipsStatusFigma).map((item) => item.icon),
    ...Object.values(modelKinksStatusFigma).map((item) => item.icon),
    ...Object.values(fanClipsStatusFigma).map((item) => item.icon),
    ...Object.values(fanKinksStatusFigma).map((item) => item.icon),
    'order-more-slash-circle-01.svg',
    'order-more-user-x-02.svg',
    'order-swipe-annotation-alert.svg',
  ]),
]);

function src(fileName) {
  return cprSrc(cprUrls, fileName);
}

const props = defineProps({
  role: {
    type: String,
    required: true,
    validator: (v) => ['model', 'fan'].includes(v),
  },
  flow: {
    type: String,
    required: true,
    validator: (v) => ['kinks', 'clips', 'all'].includes(v),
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

const columns = computed(() =>
  getOrderTableColumns(props.role).map((col) => {
    if (col.key === 'order') return { ...col, label: t('customRequest.orders.columns.order') };
    if (col.key === 'party') {
      return {
        ...col,
        label: t(props.role === 'model' ? 'customRequest.orders.columns.from' : 'customRequest.orders.columns.to'),
      };
    }
    if (col.key === 'status') return { ...col, label: t('customRequest.orders.columns.status') };
    if (col.key === 'deadline') return { ...col, label: t('customRequest.orders.columns.deadline') };
    if (col.key === 'createDate') return { ...col, label: t('customRequest.orders.columns.createDate') };
    if (col.key === 'total') return { ...col, label: t('customRequest.orders.columns.total') };
    return col;
  }),
);

function rowFlow(row) {
  if (row?.flow === 'clips' || row?.flow === 'kinks') return row.flow;
  return props.flow === 'clips' ? 'clips' : 'kinks';
}

function themeFor(row) {
  const flow = rowFlow(row);
  const theme = flowVisual[flow];
  return {
    ...theme,
    icon: src(theme.icon),
    label: t(`customRequest.orders.flow.${flow}`),
  };
}

function mobileBorderClass(row) {
  return rowFlow(row) === 'clips' ? 'border-l-[#22CCEE]' : 'border-l-[#FF4405]';
}

const swipeActions = computed(() => (
  props.role === 'fan'
    ? [
        {
          id: 'cancelOrder',
          label: t('customRequest.orders.swipe.cancelOrder'),
          icon: src('order-more-slash-circle-01.svg'),
          iconClass: '',
          buttonClass: 'bg-white dark:bg-[#181a1b]',
          textClass: 'text-[#FF4405]',
        },
        {
          id: 'report',
          label: t('customRequest.orders.swipe.report'),
          icon: src('order-swipe-annotation-alert.svg'),
          iconClass: '',
          buttonClass: 'bg-[#FF4405]',
          textClass: 'text-white',
        },
      ]
    : [
        {
          id: 'requestDecline',
          label: t('customRequest.orders.swipe.requestDecline'),
          icon: src('order-more-slash-circle-01.svg'),
          iconClass: '',
          buttonClass: 'bg-white dark:bg-[#181a1b]',
          textClass: 'text-[#FF4405]',
        },
        {
          id: 'blockUser',
          label: t('customRequest.orders.swipe.blockUser'),
          icon: src('order-more-user-x-02.svg'),
          iconClass: 'brightness-0 invert',
          buttonClass: 'bg-[#FF4405]',
          textClass: 'text-white',
        },
      ]
));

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
  src(props.role === 'model' ? assets.avatarFan : assets.avatarCreator),
);

function tagFlow(rows, flow) {
  return rows.map((row) => ({
    ...row,
    flow,
    id: props.flow === 'all' ? `${flow}-${row.id}` : row.id,
  }));
}

const tableRows = computed(() => {
  if (Array.isArray(props.rows)) {
    return props.rows.map((row) => ({ ...row, flow: row.flow || rowFlow(row) }));
  }
  if (props.flow === 'all') {
    return [
      ...tagFlow(getDemoOrderRows(props.role, 'kinks'), 'kinks'),
      ...tagFlow(getDemoOrderRows(props.role, 'clips'), 'clips'),
    ];
  }
  return tagFlow(getDemoOrderRows(props.role, props.flow), props.flow);
});

const chatAriaLabel = computed(() => t('customRequest.orders.aria.openChat'));
const moreAriaLabel = computed(() => t('customRequest.orders.aria.more'));

const emit = defineEmits(['row-more-action']);

function onRowMoreAction(action, row) {
  emit('row-more-action', { action, row });
}

function statusFor(row) {
  const visual = getStatusVisual(props.role, rowFlow(row), row.statusKey);
  if (!visual) return null;
  return {
    ...visual,
    icon: src(visual.icon),
    label: t(`customRequest.orders.status.${row.statusKey}`),
  };
}

function shownOrderId(value) {
  return value === '#123456' ? t('customRequest.orders.demo.orderId') : value;
}

function shownHandle(value) {
  if (value === '@Mangoes4eva') return t('customRequest.orders.demo.handleMangoes');
  if (value === '@princesscarrotpop') return t('customRequest.orders.demo.handlePrincess');
  return value;
}

function shownDate(value) {
  return value === '22 Jan 2022' ? t('customRequest.orders.demo.date22Jan2022') : value;
}

function shownDeadlineMeta(value) {
  const keys = {
    'Due in 1 week': 'customRequest.orders.deadline.dueIn1Week',
    'Due 2 days ago': 'customRequest.orders.deadline.due2DaysAgo',
    'Shipped on Sep 30 2023': 'customRequest.orders.deadline.shippedSep302023',
    'uploaded on Sep 30 2023': 'customRequest.orders.deadline.uploadedSep302023',
  };
  return keys[value] ? t(keys[value]) : value;
}

function shownWait(value) {
  if (value === "Waiting for @fan's response") return t('customRequest.orders.wait.fan');
  if (value === "Waiting for @model's response") return t('customRequest.orders.wait.model');
  return value;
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
        text: t('customRequest.orders.action.confirmOrder'),
        leftIcon: src(assets.checkCircleBroken),
        wrapper: buttonWrappers.ordersConfirm,
      };
    case 'uploadClip':
      return {
        theme: 'cprOrdersTableGreen',
        text: t('customRequest.orders.action.uploadClip'),
        leftIcon: src(assets.uploadCloud),
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'addTracking':
      return {
        theme: 'cprOrdersTableGreen',
        text: t('customRequest.orders.action.addTracking'),
        leftIcon: src(assets.mark),
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'viewClip':
      return {
        theme: 'cprViewClip',
        text: t('customRequest.orders.action.viewClip'),
        rightIcon: src(assets.arrowUpRight),
        rightIconClass: linkArrowIconClass,
        wrapper: '',
      };
    case 'viewTracking':
      return {
        theme: 'cprStatusBeside',
        text: t('customRequest.orders.action.viewTracking'),
        rightIcon: src(assets.arrowUpRight),
        rightIconClass: linkArrowIconClass,
        wrapper: '',
      };
    case 'payNow':
      return {
        theme: 'cprOrdersTableGreen',
        text: t('customRequest.orders.action.payNow'),
        leftIcon: src(assets.wallet),
        wrapper: buttonWrappers.ordersGreen,
      };
    case 'requirements':
      return {
        theme: 'cprOrdersTableRequirements',
        text: t('customRequest.orders.action.requirements'),
        leftIcon: src(assets.edit05),
        wrapper: '',
      };
    case 'actionRequired':
      return {
        theme: 'cprBlockUser',
        text: t('customRequest.orders.action.actionRequired'),
        leftIcon: src(assets.alertSquare),
        leftIconClass: 'size-4 shrink-0',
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
  /* no max-width — page -mx bleed needs room on the right */
  min-width: 0;
}

/* One column track for header + every row — content cannot change column width */
.cpr-orders-table :deep(.cpr-orders-ft-header),
.cpr-orders-table :deep(.cpr-orders-ft-row) {
  display: grid !important;
  /* Deadline track must fit "uploaded on Sep 30 2023" at 100% zoom (Figma 14:176132) */
  grid-template-columns:
    10%
    12%
    10.5rem
    minmax(12.5rem, 15%)
    10%
    8%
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

/* Deadline col — keep full "uploaded on Sep 30 2023" visible at 100% zoom */
.cpr-orders-table :deep(.cpr-orders-ft-header > div:nth-child(4)),
.cpr-orders-table :deep(.cpr-orders-ft-row > div:nth-child(4)) {
  overflow: visible !important;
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