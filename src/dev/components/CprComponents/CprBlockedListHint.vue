<template>
  <p class="w-full text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]">
    <span>{{ textBeforeLink }}</span>
    <span class="text-[#667085] underline decoration-solid dark:text-[#9e9589]">{{
      linkText
    }}</span>
    <span>{{ textAfterLink }}</span>
  </p>
</template>

<script setup>
defineProps({
  textBeforeLink: {
    type: String,
    default:
      'To manage other restrictions to this user, You can always manage your blocked list on ',
  },
  linkText: {
    type: String,
    default: 'account > Security and Privacy > blocked user',
  },
  textAfterLink: {
    type: String,
    default: '.',
  },
});
</script>