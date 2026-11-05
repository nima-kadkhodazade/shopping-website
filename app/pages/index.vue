<script setup lang="ts">
import { ShieldCheck, Truck, HandCoins, Headset } from "@lucide/vue";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "پسته ۵۰۰ گرمی",
    price: 1500000,
    image: "../public/images/Product/400x400.webp",
    stock: 1,
  },
  {
    id: 2,
    name: "بادام ۵۰۰ گرمی",
    price: 1100000,
    image: "../public/images/Product/400x400.webp",
    stock: 1,
  },
  {
    id: 3,
    name: "گردو ۵۰۰ گرمی",
    price: 1100000,
    image: "../public/images/Product/400x400.webp",
    stock: 0,
  },
  {
    id: 4,
    name: "بستنی خشک ۵۰۰ گرمی",
    price: 550000,
    image: "../public/images/Product/400x400.webp",
    stock: 5,
  },
];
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
  <section class="flex justify-center gap-5 p-5">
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

<style scoped>
.text {
  color: #092328;
}
</style>
