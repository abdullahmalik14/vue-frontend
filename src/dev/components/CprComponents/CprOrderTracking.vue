<template>
  <div class="flex w-full flex-col gap-4 p-4">
    <div class="flex w-full items-center justify-between gap-3">
      <p
        v-if="title"
        class="min-w-0 flex-1 text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]"
      >
        {{ title }}
      </p>
      <div
        v-if="showEditButton"
        class="shrink-0 filter drop-shadow-[2px_3px_0px_#000000] group hover:drop-shadow-[2px_3px_0px_#07F468]"
      >
        <DashboardPrimaryButton
          theme="cprEditDetail"
          :text="editButtonText"
          :left-icon="editButtonIcon"
          :wrapper-overrides="btnWrappers"
          @click="emit('edit')"
        />
      </div>
      <slot name="header-action" />
    </div>

    <div
      v-if="$slots.primary || $slots.secondary"
      class="flex w-full items-start gap-4"
    >
      <div v-if="$slots.primary" class="min-w-0 flex-1">
        <slot name="primary" />
      </div>
      <div v-if="$slots.secondary" class="min-w-0 flex-1">
        <slot name="secondary" />
      </div>
    </div>

    <slot />
  </div>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  title: {
    type: String,
    default: 'Tracking information',
  },
  showEditButton: {
    type: Boolean,
    default: true,
  },
  editButtonText: {
    type: String,
    default: 'Edit detail',
  },
  editButtonIcon: {
    type: String,
    default: '/dev/cdn/custom-request/edit-02.svg',
  },
});

const emit = defineEmits(['edit']);

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>
