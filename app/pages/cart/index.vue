<script setup lang="ts">
import { Plus, CircleCheck, Minus } from "@lucide/vue";
import { useCart } from "#imports";
const { increaseQuantity, decreaseQuantity, removeFromCart, cartTotal } =
  useCart();
const toast = useToast();
function increaseQuantitytest() {
  increaseQuantity(1);
  toast.add({
    title: "موفقیت",
    description: "به سبد خرید اضافه شد",
    icon: CircleCheck,
  });
}
function decreaseQuantitytest() {
  decreaseQuantity(1);
  toast.add({
    title: "موفقیت",
    description: `تعداد سفارش شما کاهش یافت`,
    icon: CircleCheck,
  });
}
function deleteOrder() {
  removeFromCart(2);
  toast.add({
    title: "موفقیت",
    description: `سفارش شما حذف شد`,
    icon: CircleCheck,
  });
}
</script>
<template>
  <UBanner :title="formatPrice(cartTotal)" />
  <UButton
    @click="increaseQuantitytest"
    color="neutral"
    variant="outline"
    :icon="Plus"
    >Increase</UButton
  >
  <UButton
    @click="decreaseQuantitytest"
    color="neutral"
    variant="outline"
    :icon="Minus"
    >Decrease</UButton
  >
  <UButton @click="deleteOrder" color="neutral" variant="outline" :icon="Minus"
    >Delete Order</UButton
  >
</template>
