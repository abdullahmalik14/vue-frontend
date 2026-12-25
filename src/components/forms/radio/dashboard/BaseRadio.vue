<template>
  <div v-bind="resolvedAttrs.wrapperAttrs.wrapper1">
    <div v-bind="resolvedAttrs.wrapperAttrs.wrapper2">
      <input
        :id="id"
        type="radio"
        :name="name"
        :value="value"
        :checked="modelValue === value"
        class="peer sr-only"
        @change="$emit('update:modelValue', value)"
      />
      <label
        v-if="label"
        :for="id"
        :data-radio-theme="theme || 'dashboard'"
        :class="[resolvedLabelClass, radioLabelClass].filter(Boolean)"
      >
        <slot>{{ label }}</slot>
      </label>
    </div>
  </div>
</template>

<script setup>
import { resolveAllConfigs } from "@/utils/componentRenderingUtils";
import { computed } from "vue";

/**
 * Named radio looks — call sites pass theme="…" like DashboardPrimaryButton.
 * Circle (before/after) lives in scoped CSS so Tailwind purge cannot drop it.
 * Show Code stays short: theme="dashboard" | "plan" | "createTag" | "auth".
 */
const radioThemes = {
  /** MediaUploader publish/schedule attach-media */
  dashboard: {
    wrapper1Class: "flex flex-col gap-2",
    wrapper2Class: "flex items-center gap-2",
    labelClass:
      "radio-label relative block cursor-pointer pl-8 text-[0.938rem] font-medium leading-6 text-black",
  },
  /** PlanSharing / LuckyDraw / EditProfile — dark-mode aware */
  plan: {
    wrapper1Class: "flex flex-col gap-2",
    wrapper2Class: "flex items-center gap-2",
    labelClass:
      "radio-label relative block cursor-pointer pl-8 text-base font-medium text-black dark:text-[#e8e6e3]",
  },
  /** CreateNewTagPopup */
  createTag: {
    wrapper1Class: "flex flex-col gap-2",
    wrapper2Class: "flex items-center gap-2",
    labelClass:
      "radio-label relative block cursor-pointer pl-8 text-[16px] font-medium font-bolder text-black dark:text-platinum",
  },
  auth: {
    wrapper1Class: "flex flex-col gap-[0.375rem] flex-1 self-stretch",
    wrapper2Class: "flex flex-col gap-2",
    labelClass: "block",
  },
  /** CPR EditRequirementsAndPricePopup — grey ring + green fill (Figma 14:179949) */
  cpr: {
    wrapper1Class: "flex flex-col gap-2",
    wrapper2Class: "flex items-start gap-2",
    labelClass:
      "radio-label relative block cursor-pointer pl-9 text-base font-medium leading-6 text-[#0C111D] dark:text-[#e8e6e3]",
  },
  /** CPR mobile filter drawer — label left, pink radio on the right (Figma 14:164776) */
  cprFilter: {
    wrapper1Class: "w-full",
    wrapper2Class: "flex w-full items-center",
    labelClass:
      "radio-label relative flex w-full cursor-pointer items-center pr-8 text-sm font-medium leading-5 text-[#344054] dark:text-[#dbd8d3]",
  },
  /** Your Media filter — gray ring, solid pink when selected, pinned to the row end. */
  fanMediaFilter: {
    wrapper1Class: "w-full",
    wrapper2Class: "flex w-full items-center",
    labelClass:
      "radio-label relative flex w-full cursor-pointer items-center pr-8 py-2.5 text-[12px] font-medium leading-[18px] text-[#667085]",
  },
};

const props = defineProps({
  modelValue: [String, Number],
  value: [String, Number],
  name: String,
  label: String,
  id: String,
  /** Optional extra label classes; prefer a named theme instead */
  radioLabelClass: { type: String, default: "" },
  theme: String,
  addId: String,
  removeId: Boolean,
  addClass: String,
  removeClass: Boolean,
  addAttributes: Object,
  removeAttributes: Array,
  wrapperOverrides: Array,
});

defineEmits(["update:modelValue"]);

const themeBundle = computed(() => radioThemes[props.theme] || radioThemes.dashboard);

const resolvedLabelClass = computed(() => themeBundle.value.labelClass);

const inputConfig = computed(() => ({
  wrappers: [
    {
      targetAttribute: "wrapper1",
      addClass: themeBundle.value.wrapper1Class,
      addAttributes: { "data-wrapper": "wrapper1" },
    },
    {
      targetAttribute: "wrapper2",
      addClass: themeBundle.value.wrapper2Class,
      addAttributes: { "data-wrapper": "wrapper2" },
    },
  ],
  elm: {
    addClass: "peer sr-only",
    addAttributes: {
      type: "radio",
      name: props.name,
    },
  },
  additionalConfig: {
    label: {
      addClass: "",
      addAttributes: { for: props.id },
    },
  },
}));

const resolvedAttrs = computed(() =>
  resolveAllConfigs(inputConfig.value, props.theme, props),
);
</script>

<style scoped>
/* Shared radio circle — themes only change colors via data-radio-theme */
.radio-label::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  border-width: 1px;
  border-style: solid;
  box-sizing: border-box;
}

.radio-label::after {
  content: "";
  position: absolute;
  left: 0.4375rem;
  top: 50%;
  transform: translateY(-50%);
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  display: none;
}

.peer:checked + .radio-label::after {
  display: block;
}

/* dashboard — MediaUploader tokens */
.radio-label[data-radio-theme="dashboard"]::before {
  border-color: #d0d5dd;
  background-color: #fff;
}
.peer:checked + .radio-label[data-radio-theme="dashboard"]::before {
  background-color: #000;
}
.radio-label[data-radio-theme="dashboard"]::after {
  background-color: #07f468;
}

/* plan — EditProfile / PlanSharing / LuckyDraw */
.radio-label[data-radio-theme="plan"]::before {
  border-color: #d0d5dd;
  background-color: #ffffff;
}
:global(.dark) .radio-label[data-radio-theme="plan"]::before {
  border-color: #3b4043;
  background-color: #181a1b;
}
.peer:checked + .radio-label[data-radio-theme="plan"]::before {
  background-color: #000000;
}
.radio-label[data-radio-theme="plan"]::after {
  background-color: #07f468;
}

/* createTag — CreateNewTagPopup tokens */
.radio-label[data-radio-theme="createTag"]::before {
  border-color: #d0d5dd;
  background-color: #fff;
}
:global(.dark) .radio-label[data-radio-theme="createTag"]::before {
  border-color: #3b4043;
  background-color: #181a1b;
}
.peer:checked + .radio-label[data-radio-theme="createTag"]::before {
  background-color: #000;
}
.radio-label[data-radio-theme="createTag"]::after {
  background-color: #07f468;
}

/* cpr — grey ring + green center (no black fill) */
.radio-label[data-radio-theme="cpr"]::before {
  width: 1.5rem;
  height: 1.5rem;
  border-color: #667085;
  background-color: transparent;
}
.peer:checked + .radio-label[data-radio-theme="cpr"]::before {
  background-color: transparent;
  border-color: #667085;
}
.radio-label[data-radio-theme="cpr"]::after {
  left: 0.375rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: #07f468;
}

/* cprFilter — empty ring, solid pink when selected, pinned to the row end */
.radio-label[data-radio-theme="cprFilter"]::before {
  left: auto;
  right: 0;
  width: 1rem;
  height: 1rem;
  border-color: #fff;
  background-color: #fff;
}
.peer:checked + .radio-label[data-radio-theme="cprFilter"]::before {
  border-color: #fff;
  background-color: #ff0066;
}
.radio-label[data-radio-theme="cprFilter"]::after,
.peer:checked + .radio-label[data-radio-theme="cprFilter"]::after {
  display: none;
}

/* fanMediaFilter — gray ring, solid pink when selected */
.radio-label[data-radio-theme="fanMediaFilter"]::before {
  left: auto;
  right: 0;
  width: 1rem;
  height: 1rem;
  border-color: #d0d5dd;
  background-color: #eaecf0;
}
.peer:checked + .radio-label[data-radio-theme="fanMediaFilter"]::before {
  border-color: #fff;
  background-color: #ff0066;
}
.radio-label[data-radio-theme="fanMediaFilter"]::after,
.peer:checked + .radio-label[data-radio-theme="fanMediaFilter"]::after {
  display: none;
}
</style>
