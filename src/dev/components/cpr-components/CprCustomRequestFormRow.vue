<template>
  <!-- Single form row (Figma 14:175328 / 14:175333) -->
  <div data-component="cpr-custom-request-form-row" class="flex w-full min-w-0 items-center justify-between gap-4">
    <div class="flex min-w-0 items-center gap-4">
      <div
        class="flex shrink-0 items-center justify-center p-2.5"
        :class="thumbnailClass"
      >
        <img
          :src="icon"
          alt=""
          class="size-9 shrink-0 object-contain"
          :class="iconClass"
        />
      </div>
      <p
        class="truncate text-xl font-semibold leading-[30px] text-[#0C111D] dark:text-[#dbd8d3]"
      >
        {{ title }}
      </p>
    </div>

    <DashboardPrimaryButton data-action="edit"
      theme="cprFormRowEdit"
      :text="editLabel || t('customRequest.copy.p444')"
      :left-icon="editIcon || iconSrc.edit"
      :wrapper-overrides="btnWrappers"
      @click="emit('edit')"
    />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useCprSrcMap } from './cprAssets.js';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

const { t } = useI18n();

const iconSrc = useCprSrcMap({ edit: 'edit-02.svg' });

defineProps({
  title: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  thumbnailClass: {
    type: String,
    default: 'bg-[#FEE8D6]',
  },
  iconClass: {
    type: String,
    default: '',
  },
  editIcon: {
    type: String,
    default: '',
  },
  editLabel: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['edit']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>