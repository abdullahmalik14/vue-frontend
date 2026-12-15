<template>
  <GuestPurchaseFlowPopup
    :model-value="modelValue"
    :product="product"
    :preset="preset"
    saved-card-variant="default"
    :show-debug="false"
    payment-scenario="success"
    :show-account-email="false"
    :show-shipping-address="false"
    :requires-shipping="true"
    :pay-on-proceed="true"
    shell-class="!bg-[#111111]"
    @update:model-value="emit('update:modelValue', $event)"
    @paid="onPaid"
  />
</template>

<script setup>
import GuestPurchaseFlowPopup from '@/dev/components/checkout/purchase/GuestPurchaseFlowPopup.vue';
import { useCprLiveOrdersStore } from '@/stores/useCprLiveOrdersStore.js';

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  product: { type: Object, default: null },
  preset: { type: Object, default: null },
  orderId: { type: String, default: '' },
});

const emit = defineEmits(['update:modelValue', 'paid']);
const liveOrders = useCprLiveOrdersStore();

function onPaid(result) {
  const id = props.orderId || props.product?.id || '';
  if (id) liveOrders.setStatus(id, 'pendingShipping');
  emit('paid', result);
}
</script>
