<template>
  <ul data-component="cpr-button-showcase-group" class="flex w-full flex-col gap-4">
    <li
      v-for="(item, index) in items"
      :key="`${item.theme}-${item.text}-${index}`"
      :class="item.fullWidth ? 'w-full' : 'w-max max-w-full'"
    >
      <div
        :class="[
          item.wrapper || '',
          item.fullWidth ? 'w-full' : '',
        ]"
      >
        <DashboardPrimaryButton
          :theme="item.theme"
          :text="item.text"
          :left-icon="item.leftIcon"
          :right-icon="item.rightIcon"
          :wrapper-overrides="btnWrappers"
          :custom-class="item.fullWidth ? '!w-full' : undefined"
        >
          <template v-if="item.toastArrow" #rightIcon>
            <svg
              class="size-4 shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </template>
        </DashboardPrimaryButton>
      </div>
    </li>
  </ul>
</template>

<script setup>
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';

defineProps({
  items: { type: Array, required: true },
});

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];
</script>