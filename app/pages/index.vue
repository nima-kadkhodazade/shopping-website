<script setup lang="ts">
import { ShieldCheck, Truck, HandCoins, Headset } from "@lucide/vue";
import type { Product, ProductVariant } from "#imports";

const products: Product[] = [
  {
    id: 1,
    name: "پسته",
    slug: "pesteh",
    description: "پسته تازه و باکیفیت",
    brand_id: null,
    category_id: 1,
    product_type: "simple",
    status: "published",
    variants: [
      {
        id: 101,
        product_id: 1,
        title: "۵۰۰ گرم",
        sku: "PST-500",
        price: 1500000,
        stock: 10,
        is_active: true,
        weight_value: 500,
        weight_unit: "g",
      },
    ],
  },
  {
    id: 2,
    name: "بادام",
    slug: "badam",
    description: "بادام تازه",
    brand_id: null,
    category_id: 1,
    product_type: "variable",
    status: "published",
    variants: [
      {
        id: 201,
        product_id: 2,
        title: "۲۵۰ گرم",
        sku: "BDM-250",
        price: 600000,
        stock: 8,
        is_active: true,
        weight_value: 250,
        weight_unit: "g",
      },
      {
        id: 202,
        product_id: 2,
        title: "۵۰۰ گرم",
        sku: "BDM-500",
        price: 1100000,
        stock: 5,
        is_active: true,
        weight_value: 500,
        weight_unit: "g",
      },
    ],
  },
  {
    id: 3,
    name: "گردو",
    slug: "gerdoo",
    description: "گردوی تازه",
    brand_id: null,
    category_id: 1,
    product_type: "simple",
    status: "published",
    variants: [
      {
        id: 303,
        product_id: 3,
        title: "۵۰۰ گرم",
        sku: "GRD-500",
        price: 1100000,
        stock: 0,
        is_active: true,
        weight_value: 500,
        weight_unit: "g",
      },
    ],
  },
  {
    id: 4,
    name: "بستنی خشک",
    slug: "dryicecream",
    description: "بستنی خشک تازه و باکیفیت",
    brand_id: null,
    category_id: 1,
    product_type: "simple",
    status: "published",
    variants: [
      {
        id: 404,
        product_id: 4,
        title: "500 گرم",
        sku: "PST-600",
        price: 1500000,
        stock: 10,
        is_active: true,
        weight_value: 500,
        weight_unit: "g",
      },
    ],
  },
];

const productImages: Record<number, string> = {
  1: "/images/Product/400x400.webp",
  2: "/images/Product/400x400.webp",
  3: "/images/Product/400x400.webp",
  4: "/images/Product/400x400.webp",
};

const defaultImage = "/images/Product/400x400.webp";
</script>
<template>
  <section id="background">
    <div
      class="flex justify-center lg:pr-20 pt-10 lg:justify-start p-10 text-center bg-cover bg-no-repeat h-[calc(100vh-200px)] items-center"
    >
      <div
        class="text-bg-green flex flex-col items-center lg:items-start gap-4 cursor-default"
      >
        <h1
          class="text-3xl font-semibold bg-[#F5F0E6]/80 text-[#164E3B] w-fit p-1"
        >
          فروشگاه خشکبار
        </h1>
        <p class="text-3xl lg:text-6xl font-semibold bg-text-green w-fit p-1">
          طعم اصالت <br />
          سلامت در هر دانه
        </p>
        <p class="bg-text-green font-semibold w-fit p-1">
          با بهترین و تازه ترین خشکبار ایرانی و خارجی <br />
          سلامتی و انرژی را به زندگی خود هدیه دهید
        </p>
        <UButton
          trailing-icon="i-lucide-arrow-left"
          class="w-fit cursor-pointer bg-bg-green text-text-green hover:bg-text-green hover:text-bg-green"
          size="xl"
          variant="solid"
          to="/product"
        >
          مشاهده محصولات</UButton
        >
      </div>
    </div>
  </section>
  <section>
    <div class="bg-bg-green">
      <ul
        class="flex flex-wrap justify-center items-center gap-5 lg:justify-evenly p-10 text-text-green cursor-default"
      >
        <li
          class="gap-4 w-full lg:w-fit flex flex-col text-center items-center lg:flex-row lg:text-right"
        >
          <ShieldCheck :size="60" />
          <span>
            <h1 class="text-2xl font-semibold">تضمین کیفیت</h1>
            <p>محصولات تازه و درجه یک</p>
          </span>
        </li>
        <li
          class="gap-4 w-full lg:w-fit flex flex-col text-center items-center lg:flex-row lg:text-right"
        >
          <Truck :size="60" />
          <span>
            <h1 class="text-2xl font-semibold">ارسال سریع</h1>
            <p>به سراسر کشور</p>
          </span>
        </li>
        <li
          class="gap-4 w-full lg:w-fit flex flex-col text-center items-center lg:flex-row lg:text-right"
        >
          <HandCoins :size="60" />
          <span>
            <h1 class="text-2xl font-semibold">خرید مطمئن</h1>
            <p>محصولات با ضمانت بازگشت وجه</p>
          </span>
        </li>
        <li
          class="gap-4 w-full lg:w-fit flex flex-col text-center items-center lg:flex-row lg:text-right"
        >
          <Headset :size="60" />
          <span>
            <h1 class="text-2xl font-semibold">پشتیبانی ۲۴ ساعته</h1>
            <p>در تمام روز های هفته</p>
          </span>
        </li>
      </ul>
    </div>
  </section>
  <section class="flex flex-wrap gap-5 p-1">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :id="product.id"
      :name="product.name"
      :slug="product.slug"
      :image="productImages[product.id] ?? defaultImage"
      :product_type="product.product_type"
      :variants="product.variants"
    />
  </section>
</template>

<style scoped>
.text {
  color: #092328;
}
</style>
