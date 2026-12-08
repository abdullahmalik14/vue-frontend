<template>
  <!-- Blocked user list — one responsive UI (Figma 14:183460 / 14:172614) — UI only, no modal shell -->
  <div data-component="block-user-popup"
    class="flex w-full max-w-[801px] flex-col gap-4 rounded-[5px] bg-[rgba(249,250,251,0.9)] p-2 backdrop-blur-[50px] md:gap-6 md:bg-[rgba(255,255,255,0.9)] md:p-6 dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full items-center px-2 py-2 md:hidden">
      <button data-action="back"
        type="button"
        class="inline-flex items-center gap-1 border-0 bg-transparent p-0"
        :aria-label="backAriaLabel || t('customRequest.copy.p016')"
        @click="emit('back')"
      >
        <img :src="assets.arrowLeft" alt="" class="size-4 shrink-0" />
        <span
          class="text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ title || t('customRequest.copy.p058') }}
        </span>
      </button>
    </div>

    <div class="hidden w-full items-start justify-between gap-2 md:flex">
      <Heading
        tag="h2"
        theme="custom"
        no-wrap
        add-class="min-w-0 flex-1 text-xl font-semibold leading-[30px] text-[#0C111D] dark:text-[#dbd8d3]"
        :text="title || t('customRequest.copy.p058')"
      />
      <button data-action="close"
        type="button"
        class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
        :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
        @click="emit('close')"
      >
        <img :src="closeIcon || assets.close" alt="" class="size-6" />
      </button>
    </div>

    <div class="flex w-full flex-col gap-2.5 px-2 md:gap-4 md:px-0">
      <div
        class="w-full text-sm leading-5 text-[#667085] md:text-base md:leading-6 dark:text-[#9e9589]"
      >
        <Paragraph
          no-wrap
          font-size="text-sm md:text-base"
          font-weight="font-normal"
          font-color="text-[#667085] dark:text-[#9e9589]"
          layout-class="inline"
          add-class="!m-0 !inline"
          :text="descriptionBeforeLink || t('customRequest.copy.p059')"
        />
        <button data-action="view-full-list"
          type="button"
          class="inline border-0 bg-transparent p-0 text-sm font-medium leading-5 text-[#667085] underline decoration-solid md:text-base md:leading-6 dark:text-[#9e9589]"
          @click="emit('view-full-list')"
        >
          {{ fullListLinkText || t('customRequest.copy.p060') }}
        </button>
        <Paragraph
          no-wrap
          font-size="text-sm md:text-base"
          font-weight="font-normal"
          font-color="text-[#667085] dark:text-[#9e9589]"
          layout-class="inline"
          add-class="!m-0 !inline"
          :text="descriptionAfterLink || t('customRequest.copy.p011')"
        />
      </div>

      <DashboardTextInput
        v-model="searchQuery"
        :placeholder="searchPlaceholder || t('customRequest.copy.p061')"
        :left-icon="assets.searchSm"
        left-icon-class="size-5"
        input-class="!text-base !leading-6 placeholder:!text-[#98A2B3] dark:placeholder:!text-[#76736C]"
        wrapper-class="!h-12 !items-center !gap-2 !border-0 !bg-[rgba(255,255,255,0.75)] !pl-3 !pr-3 !shadow-none !backdrop-blur-[50px] dark:!bg-[#181a1b]/75"
      />
    </div>

    <div
      class="cpr-block-user-table relative -mx-2 w-[calc(100%+1rem)] md:-mx-6 md:w-[calc(100%+48px)]"
    >
      <FlexTable
        ref="blockedTableRef"
        :columns="columns"
        :rows="filteredRows"
        :theme="tableTheme"
        :theme-mobile="tableThemeMobile"
        show-mobile
        :inner-scroll="true"
        :sticky-header="true"
        max-height="400px"
        body-class="cpr-blocked-user-table-scroll"
        desktop-breakpoint="md"
      >
      <template #header.username="{ col }">
        <div class="flex min-h-[42px] w-full items-center pl-6 pr-2.5">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.blockedFrom="{ col }">
        <div class="flex min-h-[42px] w-full items-center px-2.5">
          <span
            class="truncate text-sm font-normal leading-5 text-[#667085] dark:text-[#9e9589]"
          >
            {{ col.label }}
          </span>
        </div>
      </template>

      <template #header.status>
        <span class="sr-only">{{ t('customRequest.copy.p055') }}</span>
      </template>

      <template #header.actions>
        <span class="sr-only">{{ t('customRequest.copy.p056') }}</span>
      </template>

      <template #cell.username="{ row }">
        <div class="flex h-14 w-full items-center gap-[5px] pl-6 pr-2.5">
          <img
            :src="row.avatar"
            alt=""
            class="size-5 shrink-0 rounded-full border border-black/[0.08] object-cover"
          />
          <span
            class="min-w-0 flex-1 truncate text-xs font-normal leading-[18px] text-[#344054] dark:text-[#bdb8af]"
          >
            {{ row.username }}
          </span>
        </div>
      </template>

      <template #cell.blockedFrom="{ row }">
        <div class="flex h-14 w-full items-center px-2.5">
          <span
            class="truncate text-xs font-normal leading-[18px] text-[#667085] dark:text-[#9e9589]"
          >
            {{ row.blockedFrom }}
          </span>
        </div>
      </template>

      <template #cell.status="{ row }">
        <div class="flex h-14 w-full items-center justify-center px-2.5">
          <div
            v-if="row.subscriberStatus === 'new'"
            class="flex h-6 shrink-0"
          >
            <div
              class="flex items-center justify-center bg-[#ffe500] p-1 backdrop-blur-[10px] dark:bg-[#a99700]"
            >
              <img :src="assets.stars" alt="" class="size-4" />
            </div>
            <div
              class="flex h-6 items-center bg-black px-1.5 py-0.5 backdrop-blur-[10px] dark:bg-[#181a1b]"
            >
              <span class="text-xs font-medium leading-[18px] text-[#ffe500]">
                {{ t('customRequest.copy.p057') }}
              </span>
            </div>
          </div>
        </div>
      </template>

      <template #cell.actions>
        <div class="flex h-14 w-full items-center justify-end gap-3 pr-3">
          <button
            type="button"
            class="inline-flex min-w-[56px] items-center justify-center gap-2 px-2 py-1"
            @click.stop="emit('unblock')"
          >
            <img :src="assets.userCheck" alt="" class="size-4 shrink-0" />
            <span
              class="text-xs font-semibold capitalize tracking-[0.3px] text-[#FF4405]"
            >
              {{ unblockLabel || t('customRequest.copy.p063') }}
            </span>
          </button>
          <button
            type="button"
            class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
            :aria-label="moreAriaLabel || t('customRequest.copy.p064')"
            @click.stop="emit('more')"
          >
            <img :src="assets.more" alt="" class="size-6" />
          </button>
        </div>
      </template>

      <template #mobile-row="{ row }">
        <div class="flex w-full flex-col gap-2">
          <div class="flex w-full items-start gap-2.5">
            <div class="flex min-w-0 flex-1 flex-col justify-center">
              <div class="flex w-full items-center gap-[5px]">
                <img
                  :src="row.avatar"
                  alt=""
                  class="size-5 shrink-0 rounded-full border border-black/[0.08] object-cover"
                />
                <span
                  class="min-w-0 flex-1 truncate text-xs font-normal leading-[18px] text-[#344054] dark:text-[#bdb8af]"
                >
                  {{ row.username }}
                </span>
              </div>
            </div>
            <div
              v-if="row.subscriberStatus === 'new'"
              class="flex h-6 shrink-0"
            >
              <div
                class="flex items-center justify-center bg-[#ffe500] p-1 backdrop-blur-[10px] dark:bg-[#a99700]"
              >
                <img :src="assets.stars" alt="" class="size-4" />
              </div>
              <div
                class="flex h-6 items-center bg-black px-1.5 py-0.5 backdrop-blur-[10px] dark:bg-[#181a1b]"
              >
                <span class="text-xs font-medium leading-[18px] text-[#ffe500]">
                  {{ t('customRequest.copy.p057') }}
                </span>
              </div>
            </div>
          </div>

          <div class="flex w-full items-end justify-between">
            <div class="flex w-[215px] flex-col items-start">
              <span
                class="text-xs font-medium leading-[18px] text-[#667085] dark:text-[#9e9589]"
              >
                {{ blockedFromLabel || t('customRequest.copy.p062') }}
              </span>
              <span
                class="text-xs font-normal leading-[18px] text-[#667085] dark:text-[#9e9589]"
              >
                {{ row.blockedFrom }}
              </span>
            </div>
            <div class="flex shrink-0 items-center gap-3 py-1">
              <button
                type="button"
                class="inline-flex min-w-[56px] items-center justify-center gap-2 px-2 py-1"
                @click.stop="emit('unblock', row)"
              >
                <img :src="assets.userCheck" alt="" class="size-4 shrink-0" />
                <span
                  class="text-xs font-semibold capitalize tracking-[0.3px] text-[#FF4405]"
                >
                  {{ unblockLabel || t('customRequest.copy.p063') }}
                </span>
              </button>
              <button
                type="button"
                class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                :aria-label="moreAriaLabel || t('customRequest.copy.p064')"
                @click.stop="emit('more', row)"
              >
                <img :src="assets.more" alt="" class="size-6" />
              </button>
            </div>
          </div>
        </div>
      </template>
      </FlexTable>

      <!-- Figma 14:183776 — 5px thumb, #344054 30%, rounded 10px (desktop body only) -->
      <div
        v-show="scrollThumbVisible"
        class="pointer-events-none absolute right-0 top-[42px] z-[2] hidden h-[400px] w-[5px] md:block"
        aria-hidden="true"
      >
        <div
          class="absolute right-0 w-[5px] rounded-[10px] bg-[#344054]/30 dark:bg-[#9e9589]/40"
          :style="scrollThumbStyle"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from 'vue';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import FlexTable from '@/components/ui/table/FlexTable.vue';

const { t } = useI18n();

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  descriptionBeforeLink: {
    type: String,
    default: '',
  },
  fullListLinkText: {
    type: String,
    default: '',
  },
  descriptionAfterLink: {
    type: String,
    default: '',
  },
  searchPlaceholder: {
    type: String,
    default: '',
  },
  blockedFromLabel: {
    type: String,
    default: '',
  },
  unblockLabel: {
    type: String,
    default: '',
  },
  closeIcon: {
    type: String,
    default: '',
  },
  closeAriaLabel: {
    type: String,
    default: '',
  },
  backAriaLabel: {
    type: String,
    default: '',
  },
  moreAriaLabel: {
    type: String,
    default: '',
  },
  rows: {
    type: Array,
    default: null,
  },
});

const emit = defineEmits(['close', 'back', 'view-full-list', 'more', 'unblock']);

const assets = useCprSrcMap({
  arrowLeft: 'arrow-left.svg',
  searchSm: 'search-sm.svg',
  stars: 'stars-01.svg',
  userCheck: 'user-check-02.svg',
  more: 'icon-more-vertical.svg',
  avatar: 'avatar-mangoes.png',
  close: 'x-close.svg',
});

const searchQuery = ref('');
const blockedTableRef = ref(null);
const scrollThumbVisible = ref(false);
const scrollThumbTop = ref(0);
const scrollThumbHeight = ref(0);

const scrollThumbStyle = computed(() => ({
  height: `${scrollThumbHeight.value}px`,
  transform: `translateY(${scrollThumbTop.value}px)`,
}));

let scrollBodyEl = null;
let resizeObserver;

function getScrollBodyEl() {
  return blockedTableRef.value?.bodyEl ?? null;
}

function updateScrollThumb() {
  const el = getScrollBodyEl();
  if (!el) return;

  const { scrollTop, scrollHeight, clientHeight } = el;
  const maxScroll = scrollHeight - clientHeight;

  if (maxScroll <= 1) {
    scrollThumbVisible.value = false;
    return;
  }

  scrollThumbVisible.value = true;
  scrollThumbHeight.value = Math.max(
    32,
    (clientHeight / scrollHeight) * clientHeight,
  );
  const travel = clientHeight - scrollThumbHeight.value;
  scrollThumbTop.value =
    travel > 0 ? (scrollTop / maxScroll) * travel : 0;
}

function bindScrollBody() {
  unbindScrollBody();
  scrollBodyEl = getScrollBodyEl();
  if (!scrollBodyEl) return;

  scrollBodyEl.addEventListener('scroll', updateScrollThumb, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateScrollThumb());
    resizeObserver.observe(scrollBodyEl);
  }
  updateScrollThumb();
}

function unbindScrollBody() {
  if (scrollBodyEl) {
    scrollBodyEl.removeEventListener('scroll', updateScrollThumb);
    scrollBodyEl = null;
  }
  resizeObserver?.disconnect();
  resizeObserver = undefined;
}

onMounted(() => {
  nextTick(() => bindScrollBody());
});

onBeforeUnmount(() => {
  unbindScrollBody();
});

const defaultRows = computed(() => Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  username: t('customRequest.copy.p065'),
  avatar: assets.value.avatar,
  blockedFrom: t('customRequest.copy.p066'),
  subscriberStatus: 'new',
})));

const sourceRows = computed(() =>
  props.rows && props.rows.length ? props.rows : defaultRows.value,
);

const filteredRows = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return sourceRows.value;
  return sourceRows.value.filter((row) =>
    String(row.username || '')
      .toLowerCase()
      .includes(query),
  );
});

watch(
  () => filteredRows.value.length,
  () => nextTick(() => bindScrollBody()),
);

const columns = [
  {
    key: 'username',
    label: t('customRequest.copy.p067'),
    basis: { default: 'grow', md: 'md:min-w-0 md:flex-1' },
    grow: true,
  },
  {
    key: 'blockedFrom',
    label: t('customRequest.copy.p062'),
    basis: { default: 'grow', md: 'md:min-w-0 md:flex-1' },
    grow: true,
  },
  {
    key: 'status',
    label: '',
    basis: { default: 'grow', md: 'md:min-w-0 md:flex-1' },
    align: 'center',
    grow: true,
  },
  {
    key: 'actions',
    label: '',
    basis: { default: 'grow', md: 'md:min-w-0 md:flex-1' },
    align: 'right',
    grow: true,
  },
];

const tableTheme = {
  container: 'relative w-full overflow-hidden bg-transparent',
  header: 'w-full bg-white dark:bg-[#181a1b] md:bg-[rgba(255,255,255,0.9)]',
  headerRow:
    'flex w-full min-w-full items-center border-b border-[#667085] dark:border-[#655e53]',
  headerCell: 'flex min-h-[42px] items-center',
  row: 'flex w-full min-h-14 items-center odd:bg-[rgba(242,244,247,0.5)] even:bg-transparent dark:odd:bg-[#222526]/50',
  cell: 'flex h-full min-h-14 items-center',
  footer: 'hidden',
};

const tableThemeMobile = {
  container: 'flex w-full flex-col md:hidden',
  card: 'flex w-full flex-col bg-white px-2 py-3 dark:bg-[#181a1b]',
  cardRow: '',
  cardLabel: '',
  cardValue: '',
  footer: 'hidden',
};
</script>

<style scoped>
/* Native bar hidden — Figma 14:183776 overlay thumb */
:deep(.cpr-blocked-user-table-scroll) {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

:deep(.cpr-blocked-user-table-scroll::-webkit-scrollbar) {
  display: none;
  width: 0;
  height: 0;
}

/* Mobile list only — FlexTable defaults p-2 space-y-3; Figma 14:172614 gap-1, flush edges */
@media (max-width: 767px) {
  .cpr-block-user-table :deep(div.p-2.space-y-3) {
    padding: 0;
  }

  .cpr-block-user-table :deep(div.p-2.space-y-3 > * + *) {
    margin-top: 0.25rem;
  }
}
</style>