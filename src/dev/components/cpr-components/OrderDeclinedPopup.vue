<template>
  <!-- Order declined confirmation (Figma 14:177872) — UI only -->
  <div data-component="order-declined-popup"
    class="flex w-full max-w-[416px] flex-col items-start gap-6 rounded-[5px] bg-[rgba(255,255,255,0.9)] p-4 backdrop-blur-[50px] dark:bg-[#181a1b]/90"
  >
    <div class="flex w-full flex-col items-start gap-2">
      <div class="flex w-full items-start justify-between gap-2">
        <Heading
          tag="h2"
          theme="custom"
          no-wrap
          add-class="min-w-0 flex-1 text-base font-semibold leading-6 text-[#344054] dark:text-[#bdb8af]"
          :text="title || t('customRequest.copy.p601')"
        />
        <button data-action="close"
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
          :aria-label="closeAriaLabel || t('customRequest.copy.p004')"
          @click="emit('close')"
        >
          <img :src="closeIcon || iconSrc.close" alt="" class="size-6" />
        </button>
      </div>

      <div class="flex w-full flex-col gap-4">
        <Paragraph
          no-wrap
          font-size="text-base"
          font-weight="font-normal"
          font-color="text-[#344054] dark:text-[#bdb8af]"
          layout-class="w-full leading-6"
          :text="descriptionFirst || t('customRequest.copy.p602')"
        />
        <Paragraph
          no-wrap
          font-size="text-base"
          font-weight="font-normal"
          font-color="text-[#344054] dark:text-[#bdb8af]"
          layout-class="w-full leading-6"
          :text="descriptionSecond || t('customRequest.copy.p603')"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import Heading from '@/components/ui/typography/Heading.vue';
import Paragraph from '@/components/ui/typography/Paragraph.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ close: 'x-close.svg' });

defineProps({
  title: {
    type: String,
    default: '',
  },
  descriptionFirst: {
    type: String,
    default: '',
  },
  descriptionSecond: {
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
});

const emit = defineEmits(['close']);
</script>
