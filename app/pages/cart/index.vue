<script setup lang="ts">
import { Plus, CircleCheck, Minus } from "@lucide/vue";
import { useCart, type Product } from "#imports";
import ProductItem from "~/components/cart/ProductItem.vue";
const { increaseQuantity, decreaseQuantity, removeFromCart } =
  useCart();
const toast = useToast();
function increaseQuantitytest() {
  const success = increaseQuantity(101);
  if (!success) return;
  toast.add({
    title: "موفقیت",
    description: "به سبد خرید اضافه شد",
    icon: CircleCheck,
  });
}
function decreaseQuantitytest() {
  decreaseQuantity(101);
  toast.add({
    title: "موفقیت",
    description: `تعداد سفارش شما کاهش یافت`,
    icon: CircleCheck,
  });
}
function deleteOrder() {
  removeFromCart(101);
  toast.add({
    title: "موفقیت",
    description: `سفارش شما حذف شد`,
    icon: CircleCheck,
  });
}
</script>
<template>
  <section>
    <div class="flex justify-center">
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
            image="/images/Product/400x400.webp"
            :key="1"
            :quantity="5"
            :variant_id="101"
            :product_id="1"
            name="پسته"
            variant_title="500 گرمی"
            :price="1000000"
            :stock="5"
          />
          <ProductItem
            image="/images/Product/400x400.webp"
            :key="1"
            :quantity="5"
            :variant_id="201"
            :product_id="2"
            name="بادام"
            variant_title="1 کیلویی"
            :price="560000"
            :stock="10"
          />
        </tbody>
      </table>
    </div>
  </section>
</template>
