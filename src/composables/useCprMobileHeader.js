import { ref } from 'vue';

/** Bumped when the mobile CPR header asks the orders page to open settings. */
const openSettingTick = ref(0);

export function useCprMobileHeader() {
  function requestOpenSetting() {
    openSettingTick.value += 1;
  }

  return {
    openSettingTick,
    requestOpenSetting,
  };
}
