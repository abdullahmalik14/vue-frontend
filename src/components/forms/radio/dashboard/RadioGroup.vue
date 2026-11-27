<template>
  <div class="space-y-3">
    <label v-if="label" class="block text-sm mb-2" :class="labelClass">
      {{ label }}
    </label>
    <div :class="optionsClass || 'space-y-2'">
      <BaseRadio
        v-for="option in options"
        :key="option.value"
        :model-value="modelValue"
        :value="option.value"
        :name="name"
        :label="option.label"
        :id="`${name}-${option.value}`"
        :theme="theme"
        :radio-label-class="radioLabelClass"
        @update:model-value="$emit('update:modelValue', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import BaseRadio from './BaseRadio.vue';

defineProps({
  modelValue: {
    type: [String, Number],
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: "",
  },
  options: {
    type: Array,
    required: true,
  },
  theme: {
    type: String,
    required: true,
  },
  radioLabelClass: {
    type: String,
    default: "",
  },
  labelClass: {
    type: String,
    default: "",
  },
  /** Override options list spacing (e.g. CPR popup gap-4) */
  optionsClass: {
    type: String,
    default: "",
  },
});

defineEmits(['update:modelValue']);
</script>
