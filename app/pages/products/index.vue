<script setup lang="ts">
import ProductCard from "~/components/product/ProductCard.vue";
import { products } from "~/data/products";

const defaultImage = "/images/Product/400x400.webp";
</script>
<template>
  <section class="p-5 flex flex-wrap gap-5">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :id="product.id"
      :name="product.name"
      :slug="product.slug"
      :image="defaultImage"
      :product_type="product.product_type"
      :variants="product.variants"
    />
  </section>
</template>
