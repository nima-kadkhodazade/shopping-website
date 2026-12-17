<script setup lang="ts">
import { ShoppingBasket, MoveLeft } from "@lucide/vue";
import { useCart } from "#imports";
import ProductItem from "~/components/cart/ProductItem.vue";
import { formatPrice } from "#imports";
const {
  cartItems,
  cartTotal,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  isCartLoaded,
} = useCart();
</script>
<template>
  <section class="p-4">
    <div v-if="!isCartLoaded" class="flex p-16 justify-center items-center">
      <UEmpty loading title="در حال بارگذاری سبد خرید" size="xl" />
    </div>
    <div v-else-if="cartItems.length > 0" class="flex justify-center flex-col">
      <div
        class="bg-text-green text-black flex gap-2 items-center p-2 justify-center rounded-xl"
      >
        <span class="font-bold">مجموع سبد خرید:</span>
        <span class="font-bold">
          {{ formatPrice(cartTotal) }}
        </span>
      </div>
      <table class="table-auto border-collapse">
        <thead>
          <tr>
            <th class="p-5 w-xs">محصولات</th>
            <th class="p-5 w-xs">تعداد</th>
            <th class="p-5 w-xs">قیمت</th>
            <th class="p-5 w-xs">مجموع</th>
          </tr>
        </thead>
        <tbody>
          <ProductItem
            v-for="item in cartItems"
            :key="item.variant_id"
            v-bind="item"
            @increase="increaseQuantity"
            @decrease="decreaseQuantity"
            @remove="removeFromCart"
            MoveLeft
          />
        </tbody>
      </table>
    </div>
    <!-- Empty Cart -->
    <div v-else class="flex p-10 justify-center items-center">
      <UEmpty
        :icon="ShoppingBasket"
        title="سبد کالایی شما خالی است."
        description="هنوز محصولی به سبد خرید اضافه نکرده‌اید."
        size="xl"
        :actions="[
          {
            label: 'مشاهده محصولات',
            to: '/products',
            color: 'neutral',
            variant: 'subtle',
          },
        ]"
      />
    </div>
  </section>
</template>
