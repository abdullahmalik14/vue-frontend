<template>
  <DashboardSharedTwoColLayout no-padding>
    <div
      data-component="fan-media-page"
      class="relative flex min-h-[calc(100vh-2rem)] min-w-0 max-w-full flex-col gap-6 py-5 lg:min-h-[calc(100vh-5rem)] lg:py-10"
    >
      <div class="flex items-center justify-between gap-4 px-5 lg:px-10">
        <Heading
          :text="t('fanMedia.title')"
          tag="h1"
          theme="custom"
          no-wrap
          add-class="shrink-0 text-[1.875rem] font-medium leading-normal text-[#475467] dark:text-beige-text"
        />
      </div>

      <div class="flex flex-col gap-3 px-5 lg:flex-row lg:items-center lg:gap-4 lg:px-10">
        <MyMediaTabs v-model="currentTab" :tabs="tabList" theme="fanMedia" />

        <div class="flex h-10 min-w-0 flex-1 items-center justify-between rounded-[10px] bg-white/50">
          <label class="flex min-w-0 flex-1 items-center gap-2 px-3 py-2" for="fan-media-search">
            <img src="/dev/cdn/fan-media/search.svg" :alt="t('fanMedia.searchAlt')" class="h-5 w-5 shrink-0" />
            <input
              id="fan-media-search"
              v-model="searchQuery"
              type="text"
              :placeholder="t('fanMedia.searchPlaceholder')"
              class="min-w-0 flex-1 border-0 bg-transparent text-base leading-6 text-[#667085] outline-none placeholder:text-[#667085]"
            />
          </label>

          <button
            v-if="showFilter"
            type="button"
            data-action="open-fan-media-filter"
            class="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-[5px] px-4"
            @click="showFilterPopup = true"
          >
            <img src="/dev/cdn/fan-media/filter-funnel.svg" alt="" class="h-5 w-5" />
            <span class="text-sm font-semibold leading-5 text-[#344054]">
              {{ t('fanMedia.filterButton') }}
            </span>
            <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#FF0066]" />
          </button>
        </div>
      </div>

      <div v-if="currentTab === 'playlist'" class="relative flex justify-end px-5 lg:px-10">
        <DashboardPrimaryButton
          data-action="open-new-playlist"
          :text="t('fanMedia.playlist.new')"
          theme="fanMediaPlaylistCta"
          type="button"
          :leftIcon="playlistIcon"
          @click="playlistComposerOpen = !playlistComposerOpen"
        />
      </div>

      <div v-if="currentTab === 'playlist'" class="relative px-5 lg:px-10">
        <div
          v-if="playlistComposerOpen"
          class="absolute right-5 top-0 z-20 w-[min(100%,375px)] bg-white p-4 shadow-[0px_8px_24px_rgba(16,24,40,0.12)] lg:right-10"
        >
          <div class="mb-3 flex items-center gap-2">
            <button type="button" class="text-[#07F468]" :aria-label="t('fanMedia.playlist.newTitle')" @click="playlistComposerOpen = false">
              <img src="/dev/cdn/fan-media/chevron-up.svg" alt="" class="h-5 w-5 -rotate-90 [filter:brightness(0)_saturate(100%)_invert(72%)_sepia(61%)_saturate(2476%)_hue-rotate(93deg)_brightness(101%)_contrast(96%)]" />
            </button>
            <span class="text-sm font-medium text-[#344054]">{{ t('fanMedia.playlist.newTitle') }}</span>
          </div>
          <input
            v-model="playlistName"
            type="text"
            class="mb-3 w-full border-0 border-b border-[#EAECF0] bg-transparent pb-2 text-sm text-[#344054] outline-none"
          />
          <div class="mb-3 flex items-center justify-between gap-2">
            <CheckboxSwitch
              id="fan-media-public-playlist"
              v-model="playlistPublic"
              :label="t('fanMedia.playlist.public')"
              theme="plan"
            />
          </div>
          <DashboardPrimaryButton
            :text="t('fanMedia.playlist.create')"
            theme="fanMediaPlaylistCreate"
            type="button"
            custom-class="w-full"
            @click="createPlaylist"
          />
        </div>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <FanMediaPlaylistCard
            v-for="playlist in visiblePlaylists"
            :key="playlist.id"
            v-bind="playlist"
            :cover-style="playlist.coverStyle || null"
          />
        </div>
      </div>

      <div v-else-if="currentTab === 'creators'" class="grid grid-cols-2 gap-3 px-5 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">
        <FanSubscriptionCard
          v-for="creator in visibleCreators"
          :key="creator.id"
          variant="compact"
          :cover="creator.cover"
          :cover-style="creator.coverStyle || null"
          :title="creator.title"
          :handle="creator.handle"
          :updated="creator.updated"
          :followers="creator.followers"
          :likes="creator.likes"
          :video-count="creator.videoCount"
          :image-count="creator.imageCount"
          :gallery-count="creator.galleryCount"
          :audio-count="creator.audioCount"
        />
      </div>

      <div v-else-if="currentTab === 'recent' && libraryEmpty" class="flex flex-col px-5 lg:px-10">
        <p class="py-6 text-center text-[16px] font-semibold leading-6 text-[#344054]">{{ t('fanMedia.empty') }}</p>
        <p class="py-1 text-[16px] font-semibold leading-6 text-[#FB5BA2]">{{ t('fanMedia.recommended') }}</p>

        <section class="mt-6 flex flex-col">
          <div class="flex items-end gap-4 py-1">
            <h2 class="text-[16px] font-semibold leading-6 text-[#667085]">{{ t('fanMedia.topCreators') }}</h2>
            <button type="button" class="pb-px text-[12px] font-bold leading-[18px] text-[#FB5BA2]" @click="currentTab = 'creators'">
              {{ t('fanMedia.viewAll') }}
            </button>
          </div>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <FanSubscriptionCard
              v-for="creator in recommendedCreators"
              :key="`rec-${creator.id}`"
              variant="compact"
              :cover="creator.cover"
              :cover-style="creator.coverStyle || null"
              :title="creator.title"
              :handle="creator.handle"
              :updated="creator.updated"
              :followers="creator.followers"
              :likes="creator.likes"
              :video-count="creator.videoCount"
              :image-count="creator.imageCount"
              :gallery-count="creator.galleryCount"
              :audio-count="creator.audioCount"
            />
          </div>
        </section>

        <section class="mt-6 flex flex-col gap-2">
          <h2 class="py-1 text-[14px] font-semibold leading-5 text-[#FB5BA2]">{{ t('fanMedia.bestseller') }}</h2>
          <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <MediaCardV1
              v-for="card in bestsellers"
              :key="card.id"
              :media="card"
              variant="purchased"
              library-layout
              hide-site-logo
              :overlay-stats="false"
              :buy-label="t('mediaCard.subscribeOrBuy')"
              :action-label="t('fanMedia.discount')"
              buy-bg-color="#222222B3"
              action-bg-color="#F093FB"
            />
          </div>
        </section>
      </div>

      <div v-else class="grid grid-cols-2 gap-4 px-5 sm:grid-cols-3 lg:grid-cols-4 lg:px-10">
        <MediaCardV1
          v-for="item in visibleMedia"
          :key="item.id"
          :media="item"
          variant="purchased"
          library-layout
          show-center-icon
          hide-site-logo
          :overlay-stats="false"
        />
      </div>
    </div>

    <FanMediaFilterPopup
      v-model="showFilterPopup"
      :tab="currentTab"
      :creators="creators"
      :tags="tags"
      :applied-filters="appliedFilters"
      @apply="onFilterApply"
    />
  </DashboardSharedTwoColLayout>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import DashboardSharedTwoColLayout from '@/templates/dashboard/shared/DashboardSharedTwoColLayout.vue';
import Heading from '@/components/ui/typography/Heading.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import MyMediaTabs from '@/templates/media/media-creator/MyMediaTabs.vue';
import MediaCardV1 from '@/components/ui/media/media-cards/MediaCardV1.vue';
import FanSubscriptionCard from '@/dev/components/fanSubscription/FanSubscriptionCard.vue';
import CheckboxSwitch from '@/components/forms/checkboxes/CheckboxSwitch.vue';
import FanMediaFilterPopup from '@/dev/components/fan-media/FanMediaFilterPopup.vue';
import FanMediaPlaylistCard from '@/dev/components/fan-media/FanMediaPlaylistCard.vue';
import { useAssetUrl } from '@/composables/useAssetUrl.js';
import { FAN_MEDIA_TAGS, getFanMediaData } from '@/dev/components/fan-media/fanMediaDemo.js';

const { t } = useI18n();
const { url: sampleVideoUrl } = useAssetUrl('media.demo.sampleVideo');
const fanMediaData = getFanMediaData();
const libraryEmpty = fanMediaData.libraryEmpty;

const playlistIcon = '/dev/cdn/fan-media/playlist-add.svg';
const currentTab = ref('recent');
const searchQuery = ref('');
const showFilterPopup = ref(false);
const playlistComposerOpen = ref(false);
const playlistPublic = ref(true);
const playlistName = ref('');
const appliedFilters = ref({ sortBy: 'lastUpload', creatorIds: [], tagIds: [] });

const creators = computed(() => fanMediaData.creators);
const recommendedCreators = computed(() => fanMediaData.creators.filter((creator) => fanMediaData.recommendedCreatorIds.includes(creator.id)));
const tags = FAN_MEDIA_TAGS;
const withVideo = (item) => ({ ...item, videoUrl: sampleVideoUrl.value });
const library = computed(() => {
  if (currentTab.value === 'videos') return fanMediaData.videos.map(withVideo);
  if (currentTab.value === 'images') return fanMediaData.galleries.map(withVideo);
  if (currentTab.value === 'audios') return fanMediaData.audios.map(withVideo);
  if (currentTab.value === 'liked') return fanMediaData.liked.map(withVideo);
  return fanMediaData.recent.map(withVideo);
});
const playlists = ref(fanMediaData.playlists.map((playlist) => ({ ...playlist })));
const bestsellers = computed(() => fanMediaData.bestsellers.map(withVideo));

playlistName.value = t('fanMedia.playlist.untitled');

const tabList = computed(() => fanMediaData.tabs.map((tab) => ({
  value: tab.value,
  label: t(tab.labelKey),
  count: libraryEmpty && currentTab.value === 'recent' ? undefined : tab.count,
})));

const showFilter = computed(() => currentTab.value !== 'creators' && currentTab.value !== 'playlist');

const query = computed(() => searchQuery.value.trim().toLowerCase());

const visibleCreators = computed(() => creators.value.filter((creator) => {
  if (!query.value) return true;
  return `${creator.title} ${creator.handle} ${creator.name}`.toLowerCase().includes(query.value);
}));

const visiblePlaylists = computed(() => playlists.value.filter((playlist) => {
  if (!query.value) return true;
  return playlist.title.toLowerCase().includes(query.value);
}));

const visibleMedia = computed(() => {
  let items = library.value.filter((item) => {
    if (currentTab.value === 'videos') return item.type === 'video';
    if (currentTab.value === 'images') return item.type === 'gallery' || item.type === 'image';
    if (currentTab.value === 'audios') return item.type === 'audio';
    if (currentTab.value === 'liked') return item.liked;
    return true;
  });

  if (query.value) {
    items = items.filter((item) => `${item.title} ${item.creatorName}`.toLowerCase().includes(query.value));
  }
  if (appliedFilters.value.creatorIds.length) {
    items = items.filter((item) => appliedFilters.value.creatorIds.includes(item.creatorId));
  }
  if (appliedFilters.value.tagIds.length) {
    items = items.filter((item) => item.tags.some((tag) => appliedFilters.value.tagIds.includes(tag)));
  }

  const sorted = [...items];
  if (appliedFilters.value.sortBy === 'popular') {
    sorted.sort((a, b) => b.popularity - a.popularity);
  } else if (appliedFilters.value.sortBy === 'durationAsc') {
    sorted.sort((a, b) => a.durationSeconds - b.durationSeconds);
  } else if (appliedFilters.value.sortBy === 'durationDesc' || appliedFilters.value.sortBy === 'gallerySize') {
    sorted.sort((a, b) => (b.durationSeconds || b.gallerySize) - (a.durationSeconds || a.gallerySize));
  } else if (currentTab.value === 'liked') {
    sorted.sort((a, b) => (a.likedOrder ?? a.sortIndex) - (b.likedOrder ?? b.sortIndex));
  } else {
    sorted.sort((a, b) => a.sortIndex - b.sortIndex);
  }
  return sorted;
});

function onFilterApply(filters) {
  appliedFilters.value = filters;
}

function createPlaylist() {
  const title = playlistName.value.trim() || t('fanMedia.playlist.untitled');
  playlists.value = [
    {
      id: `playlist-${Date.now()}`,
      cover: fanMediaData.playlists[0].cover,
      title,
      count: 0,
      videoCount: 0,
      imageCount: 0,
      galleryCount: 0,
      audioCount: 0,
    },
    ...playlists.value,
  ];
  playlistComposerOpen.value = false;
  playlistName.value = t('fanMedia.playlist.untitled');
}
</script>
