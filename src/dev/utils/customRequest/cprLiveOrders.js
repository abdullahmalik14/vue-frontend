/**
 * Compatibility shim — live CPR orders now live in Pinia.
 * Prefer importing from `@/stores/useCprLiveOrdersStore.js`.
 */
export {
  useCprLiveOrdersStore,
  CPR_PRIMARY_ORDER_ID,
  placeFanKinksOrder,
  setLiveOrderStatus,
} from '@/stores/useCprLiveOrdersStore.js';
