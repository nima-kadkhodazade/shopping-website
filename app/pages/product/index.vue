<script setup lang="ts">
import ProductCard from "~/components/product/ProductCard.vue";
import type { ProductVariant } from "#imports";

const products: ProductVariant[] = [
  {
    id: 1,
    title: "پسته ۵۰۰ گرمی",
    price: 1500000,
    image: "../public/images/Product/400x400.webp",
    stock: 1,
  },
  {
    id: 2,
    title: "بادام ۵۰۰ گرمی",
    price: 1100000,
    image: "../public/images/Product/400x400.webp",
    stock: 5,
  },
  {
    id: 3,
    title: "گردو ۵۰۰ گرمی",
    price: 1100000,
    image: "../public/images/Product/400x400.webp",
    stock: 0,
  },
];
</script>
<template>
  <section class="p-5 flex gap-5">
    <ProductCard
      v-for="product in products"
      :id="product.id"
      :key="product.id"
      :name="product.name"
      :price="product.price"
      :image="product.image"
      :stock="product.stock"
    />
  </section>
</template>
