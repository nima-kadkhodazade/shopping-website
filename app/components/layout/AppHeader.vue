<script setup>
import { User, ShoppingCart } from "@lucide/vue";
import { useCart } from "#imports";
import { computed } from "#imports";

const { cartItems } = useCart();
const cartCount = computed(() =>
  cartItems.value.reduce((total, item) => {
    return total + item.quantity;
  }, 0),
);
</script>

<template>
  <header
    class="flex sticky text-text-green bg-bg-green justify-between items-center p-3 top-0 inset-x-0 z-50 h-14"
  >
    <div>
      <ul class="list-none font-semibold">
        <li>لوگو سایت</li>
      </ul>
    </div>
    <nav class="hidden lg:flex">
      <div>
        <ul class="flex items-center list-none font-semibold gap-8">
          <li class="item-animate">
            <NuxtLink to="/">صفحه اصلی</NuxtLink>
          </li>
          <li class="item-animate">
            <NuxtLink to="/products">محصولات</NuxtLink>
          </li>
          <li class="item-animate">دسته بندی ها</li>
          <li class="item-animate">درباره ما</li>
          <li class="item-animate">تماس با ما</li>
          <li class="p-0.5">
            <UInput
              trailing-icon="i-lucide-search"
              size="lg"
              placeholder="جستجوی محصولات..."
              type="search"
              variant="soft"
              class="w-72"
            />
          </li>
        </ul>
      </div>
    </nav>
    <div>
      <ul class="flex list-none font-semibold gap-4">
        <li class="item-animate">ورود/ثبت نام</li>
        <li class="item-animate">
          <User />
        </li>
        <li class="item-animate">
          <NuxtLink to="/cart">
            <UChip :text="cartCount" size="3xl" class="select-none">
              <ShoppingCart />
            </UChip>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </header>
</template>

<style>
@import url("/assets/css/main.css");
</style>
