<template>
  <BasePopup
    :modelValue="modelValue"
    :popup-config="popupConfig"
    @update:modelValue="onPopupModelUpdate"
  >
    <div
      data-component="fan-media-filter-popup"
      class="relative flex h-[100dvh] max-h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-[#F9FAFBE6] shadow-[0px_0px_10px_0px_#00000040] outline-none md:w-[352px]"
    >
      <div class="pointer-events-none absolute inset-0 z-[-1] h-full w-full backdrop-blur-[50px]"></div>

      <div class="relative z-[1] flex h-full min-h-0 flex-col px-2 pb-3 pt-2 outline-none">
        <div class="flex w-full shrink-0 items-center justify-between px-0 outline-none">
          <Heading
            :text="t('fanMedia.filter.title')"
            tag="h2"
            theme="custom"
            no-wrap
            add-class="text-sm font-semibold leading-5 text-[#344054]"
          />
          <button
            type="button"
            data-action="close-fan-media-filter"
            class="cursor-pointer outline-none hover:opacity-80 focus:outline-none focus-visible:outline-none"
            :aria-label="t('fanMedia.filter.close')"
            @click="close"
          >
            <img
              src="/dev/cdn/fan-media/close.svg"
              :alt="t('fanMedia.filter.close')"
              class="h-6 w-6"
            />
          </button>
        </div>

        <div class="mt-4 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain outline-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div v-if="selectedChips.length" class="flex flex-wrap gap-2 outline-none">
            <FanMediaTagChip
              v-for="chip in selectedChips"
              :key="chip.key"
              :label="chip.label"
              :avatar="chip.avatar"
              selected
              @toggle="chip.remove()"
            />
          </div>

          <section class="flex flex-col gap-1 outline-none">
            <h3 class="px-2 py-2 text-[14px] font-semibold uppercase leading-5 text-[#0C111D]">
              {{ t('fanMedia.filter.sortBy') }}
            </h3>
            <div
              v-for="option in sortOptions"
              :key="option.value"
              class="px-2 outline-none"
            >
              <BaseRadio
                :model-value="draft.sortBy"
                :value="option.value"
                name="fan-media-sort"
                :label="option.label"
                :id="`fan-media-sort-${option.value}`"
                theme="fanMediaFilter"
                @update:model-value="draft.sortBy = $event"
              >
                <span class="inline-flex items-center gap-1.5">
                  {{ option.label }}
                  <img
                    v-if="option.arrow"
                    :src="option.arrow === 'up' ? '/dev/cdn/fan-media/arrow-up.svg' : '/dev/cdn/fan-media/arrow-down.svg'"
                    alt=""
                    class="h-4 w-4"
                  />
                </span>
              </BaseRadio>
            </div>
          </section>

          <FanMediaFilterSection
            v-model:open="creatorsOpen"
            :title="t('fanMedia.filter.creators')"
            :meta="selectedCreatorCount ? t('fanMedia.filter.selectedCount', { count: selectedCreatorCount }) : ''"
          >
            <CheckboxGroup
              :model-value="allCreatorsSelected"
              :label="t('fanMedia.filter.selectAll')"
              custom-check-mark
              tick-stroke="#344054"
              :checkbox-class="filterCheckboxClass"
              label-class="text-[12px] font-semibold leading-[18px] text-[#344054]"
              wrapper-class="mb-2 flex min-h-8 w-full items-center"
              @update:model-value="toggleAllCreators"
            />
            <div class="relative outline-none">
              <div
                ref="creatorListRef"
                class="fan-media-creator-scroll flex max-h-[220px] flex-col overflow-y-auto outline-none"
                @scroll="syncCreatorScroll"
              >
                <button
                  v-for="creator in creators"
                  :key="creator.id"
                  type="button"
                  class="flex w-full items-center gap-[10px] py-2 pl-2 pr-4 text-left outline-none focus:outline-none focus-visible:outline-none"
                  :class="draft.creatorIds.includes(creator.id) ? 'bg-[#FCE7F3]' : 'bg-white/10'"
                  @click="toggleCreator(creator.id)"
                >
                  <img :src="creator.avatar" alt="" class="h-6 w-6 shrink-0 rounded-full object-cover" />
                  <span class="min-w-0 flex-1">
                    <span class="flex items-center gap-1">
                      <span class="truncate text-[12px] font-medium leading-[18px] text-[#667085]">{{ creator.name }}</span>
                      <img v-if="verifiedIconUrl" :src="verifiedIconUrl" alt="" class="h-2.5 w-2.5" />
                    </span>
                    <span class="flex items-center gap-3 text-[12px] leading-[18px] text-[#667085]">
                      <span class="flex items-center gap-1">
                        <img src="/dev/cdn/fan-media/eye.svg" alt="" class="h-3.5 w-3.5" />
                        {{ creator.followers }}
                      </span>
                      <span class="flex items-center gap-1">
                        <img src="/dev/cdn/fan-media/heart.svg" alt="" class="h-3.5 w-3.5" />
                        {{ creator.likes }}
                      </span>
                    </span>
                  </span>
                  <img
                    v-if="draft.creatorIds.includes(creator.id)"
                    src="/dev/cdn/fan-media/check.svg"
                    alt=""
                    class="h-4 w-4 shrink-0"
                  />
                </button>
              </div>
              <div
                v-if="creatorThumb.visible"
                class="pointer-events-none absolute right-[5px] w-[5px] bg-[#667085] opacity-20"
                :style="{ top: `${creatorThumb.top}px`, height: `${creatorThumb.height}px` }"
              />
            </div>
          </FanMediaFilterSection>

          <FanMediaFilterSection
            v-model:open="tagsOpen"
            :title="t('fanMedia.filter.tags')"
          >
            <CheckboxGroup
              :model-value="allTagsSelected"
              :label="t('fanMedia.filter.selectAll')"
              custom-check-mark
              tick-stroke="#344054"
              :checkbox-class="filterCheckboxClass"
              label-class="text-[12px] font-semibold leading-[18px] text-[#344054]"
              wrapper-class="mb-2 flex min-h-8 w-full items-center"
              @update:model-value="toggleAllTags"
            />
            <div class="flex flex-wrap gap-2 outline-none">
              <FanMediaTagChip
                v-for="tag in tags"
                :key="tag.id"
                :label="tag.label"
                :selected="draft.tagIds.includes(tag.id)"
                :removable="false"
                @toggle="toggleTag(tag.id)"
              />
            </div>
          </FanMediaFilterSection>
        </div>

        <div class="flex shrink-0 items-center gap-2 pt-4 outline-none">
          <div class="min-w-0 flex-1 outline-none">
            <DashboardPrimaryButton
              data-action="reset-fan-media-filter"
              :text="t('fanMedia.filter.reset')"
              theme="mediaFilterReset"
              type="button"
              btnBg="#FFFFFF"
              btnHoverBg="#FF4405"
              btnText="#FF4405"
              btnHoverText="#FFFFFF"
              :leftIcon="resetIconUrl"
              @click="resetDraft"
            />
          </div>
          <div class="min-w-0 flex-1 outline-none">
            <DashboardPrimaryButton
              data-action="apply-fan-media-filter"
              :text="t('fanMedia.filter.apply')"
              theme="mediaFilterApply"
              type="button"
              :leftIcon="applyIconUrl"
              @click="applyFilters"
            />
          </div>
        </div>
      </div>
    </div>
  </BasePopup>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import Heading from '@/components/ui/typography/Heading.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';
import BaseRadio from '@/components/forms/radio/dashboard/BaseRadio.vue';
import FanMediaFilterSection from '@/dev/components/fan-media/FanMediaFilterSection.vue';
import FanMediaTagChip from '@/dev/components/fan-media/FanMediaTagChip.vue';
import { useAssetUrl } from '@/composables/useAssetUrl.js';

const filterCheckboxClass =
  "h-4 w-4 box-border appearance-none [-webkit-appearance:none] border-0 bg-transparent bg-[url('/dev/cdn/fan-media/checkbox-square.svg')] bg-[length:16px_16px] bg-center bg-no-repeat shadow-none outline-none ring-0 checked:border-0 checked:bg-transparent focus:outline-none focus:ring-0 focus-visible:outline-none before:!hidden after:!hidden";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  tab: { type: String, default: 'recent' },
  creators: { type: Array, default: () => [] },
  tags: { type: Array, default: () => [] },
  appliedFilters: {
    type: Object,
    default: () => ({ sortBy: 'lastUpload', creatorIds: [], tagIds: [] }),
  },
});

const emit = defineEmits(['update:modelValue', 'apply']);
const { t } = useI18n();

const { url: resetIconUrl } = useAssetUrl('mediaUploader.icon.filterReset');
const { url: applyIconUrl } = useAssetUrl('mediaUploader.icon.filterApply');
const { url: verifiedIconUrl } = useAssetUrl('icon.media.verified');

const popupConfig = {
  actionType: 'slideIn',
  from: 'right',
  shouldShowOverlay: true,
  shouldCloseOnOutsideClick: true,
  shouldLockBodyScroll: true,
  shouldCloseOnEscape: true,
  scrollable: false,
  containerClass: 'fan-media-filter-dialog [&>div]:h-full [&>div]:min-h-0 outline-none focus:outline-none focus-visible:outline-none',
  width: { default: '100%', '>768': '352px' },
  height: { default: '100%' },
};

const creatorsOpen = ref(true);
const tagsOpen = ref(false);
const creatorListRef = ref(null);
const creatorThumb = reactive({ visible: false, top: 0, height: 100 });
const draft = reactive(cloneFilters(props.appliedFilters));

const sortOptions = computed(() => {
  const options = [{ value: 'lastUpload', label: t('fanMedia.filter.lastUpload') }];
  if (props.tab === 'videos') {
    options.push(
      { value: 'durationAsc', label: t('fanMedia.filter.videoDuration'), arrow: 'up' },
      { value: 'durationDesc', label: t('fanMedia.filter.videoDuration'), arrow: 'down' },
    );
  }
  if (props.tab === 'images') {
    options.push({ value: 'gallerySize', label: t('fanMedia.filter.gallerySize'), arrow: 'up' });
  }
  if (props.tab === 'audios') {
    options.push(
      { value: 'durationAsc', label: t('fanMedia.filter.audioDuration'), arrow: 'up' },
      { value: 'durationDesc', label: t('fanMedia.filter.audioDuration'), arrow: 'down' },
    );
  }
  options.push({ value: 'popular', label: t('fanMedia.filter.mostPopular') });
  return options;
});

const selectedCreatorCount = computed(() => draft.creatorIds.length);
const allCreatorsSelected = computed(
  () => props.creators.length > 0 && draft.creatorIds.length === props.creators.length,
);
const allTagsSelected = computed(
  () => props.tags.length > 0 && draft.tagIds.length === props.tags.length,
);

const selectedChips = computed(() => {
  const creatorChips = draft.creatorIds.map((id) => {
    const creator = props.creators.find((item) => item.id === id);
    return {
      key: `creator-${id}`,
      label: creator?.name || id,
      avatar: creator?.avatar || '',
      remove: () => toggleCreator(id),
    };
  });
  const tagChips = draft.tagIds.map((id) => {
    const tag = props.tags.find((item) => item.id === id);
    return {
      key: `tag-${id}`,
      label: tag?.label || id,
      avatar: '',
      remove: () => toggleTag(id),
    };
  });
  return [...creatorChips, ...tagChips];
});

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return;
    Object.assign(draft, cloneFilters(props.appliedFilters));
    tagsOpen.value = props.tab === 'videos' || props.tab === 'images' || props.tab === 'audios';
    if (!sortOptions.value.some((option) => option.value === draft.sortBy)) {
      draft.sortBy = 'lastUpload';
    }
    nextTick(syncCreatorScroll);
  },
);

watch([creatorsOpen, () => props.creators.length, () => props.modelValue], () => {
  nextTick(syncCreatorScroll);
});

onMounted(() => {
  nextTick(syncCreatorScroll);
});

function syncCreatorScroll() {
  const el = creatorListRef.value;
  if (!el) {
    creatorThumb.visible = false;
    return;
  }
  const { scrollTop, scrollHeight, clientHeight } = el;
  creatorThumb.visible = scrollHeight > clientHeight + 1;
  if (!creatorThumb.visible) return;
  const thumbHeight = Math.min(100, clientHeight);
  const maxTop = Math.max(clientHeight - thumbHeight, 0);
  const maxScroll = scrollHeight - clientHeight;
  creatorThumb.height = thumbHeight;
  creatorThumb.top = maxScroll > 0 ? (scrollTop / maxScroll) * maxTop : 0;
}

function cloneFilters(source) {
  return {
    sortBy: source?.sortBy || 'lastUpload',
    creatorIds: [...(source?.creatorIds || [])],
    tagIds: [...(source?.tagIds || [])],
  };
}

function toggleCreator(id) {
  const index = draft.creatorIds.indexOf(id);
  if (index >= 0) draft.creatorIds.splice(index, 1);
  else draft.creatorIds.push(id);
}

function toggleTag(id) {
  const index = draft.tagIds.indexOf(id);
  if (index >= 0) draft.tagIds.splice(index, 1);
  else draft.tagIds.push(id);
}

function toggleAllCreators(checked) {
  draft.creatorIds = checked ? props.creators.map((creator) => creator.id) : [];
}

function toggleAllTags(checked) {
  draft.tagIds = checked ? props.tags.map((tag) => tag.id) : [];
}

function resetDraft() {
  draft.sortBy = 'lastUpload';
  draft.creatorIds = [];
  draft.tagIds = [];
}

function applyFilters() {
  emit('apply', cloneFilters(draft));
  emit('update:modelValue', false);
}

function close() {
  emit('update:modelValue', false);
}

function onPopupModelUpdate(value) {
  emit('update:modelValue', value);
}
</script>

<style scoped>
.fan-media-creator-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.fan-media-creator-scroll::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

:global(.fan-media-filter-dialog),
:global(.fan-media-filter-dialog *),
:global(.fan-media-filter-dialog *:focus),
:global(.fan-media-filter-dialog *:focus-visible) {
  outline: none !important;
}
</style>
