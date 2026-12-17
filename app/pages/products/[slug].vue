<script setup lang="ts">
import { Star } from "@lucide/vue";
import { formatPrice } from "#imports";
import { products } from "~/data/products";

const route = useRoute();

const product = computed(() =>
  products.find((item) => item.slug === route.params.slug),
);

const weightItem = ref([
  {
    value: "250g",
    label: "۲۵۰ گرم",
  },
  {
    value: "500g",
    label: "۵۰۰ گرم",
  },
  {
    value: "1kg",
    label: "۱ کیلو گرم",
  },
]);

const defaultImage = "/images/Product/400x400.webp";

const productImages = [
  {
    id: 1,
    src: defaultImage,
    alt: "تصویر اصلی بادام دو آتیشه",
  },
  {
    id: 2,
    src: "/images/Product/2.jpg",
    alt: "نمای دوم بادام دو آتیشه",
  },
  {
    id: 3,
    src: defaultImage,
    alt: "نمای سوم بادام دو آتیشه",
  },
  {
    id: 4,
    src: defaultImage,
    alt: "نمای چهارم بادام دو آتیشه",
  },
];

const selectedImage = ref(productImages[0]!);
</script>

<template>
  <div v-if="!product" class="flex justify-center items-center h-screen">
    <div class="">
      <h1>محصول مورد نظر پیدا نشد.</h1>
    </div>
  </div>
  <section v-else class="flex justify-around p-10 items-center h-auto">
    <div class="flex gap-10 items-center">
      <div class="flex flex-row-reverse gap-1">
        <div class="items-center flex">
          <NuxtImg
            :src="selectedImage.src"
            class="shrink"
            width="500"
            height="500"
            :alt="selectedImage.alt"
            densities="x1 x2"
          />
        </div>
        <div
          class="flex flex-col gap-1 h-125 overflow-y-auto overflow-x-hidden scrollbar-none"
        >
          <NuxtImg
            :src="image.src"
            width="150"
            height="100"
            class="cursor-pointer transition-all"
            :class="
              selectedImage.id === image.id ? 'bg-text-green' : 'bg-transparent'
            "
            :key="image.id"
            :alt="image.alt"
            @click="selectedImage = image"
            v-for="image in productImages"
            densities="x1 x2"
          />
        </div>
      </div>
      <div class="flex flex-col gap-5">
        <h1 class="text-2xl font-bold">{{ product?.name }}</h1>
        <div class="flex items-center gap-1">
          <span>۲.۵</span>
          <div v-for="value in 5">
            <Star :size="16" :stroke-width="1" />
          </div>
        </div>
        <h3>{{ formatPrice(1000000) }}</h3>
        <hr class="h-px bg-gray-500 border-0" />
        <div class="flex gap-10 items-center">
          <div class="flex flex-col gap-3">
            <h4>وزن های موجود</h4>
            <div>
              <UToggleGroup
                type="single"
                :items="weightItem"
                color="neutral"
                variant="outline"
                active-color="neutral"
              />
            </div>
          </div>
        </div>
        <hr class="h-px bg-gray-500 border-0" />
        <div class="flex flex-col gap-2">
          <h2 class="text-red-500">تنها ۱ عدد در انبار باقی مانده</h2>
          <div class="flex gap-10 justify-between items-center">
            <UInputNumber
              :default-value="1"
              variant="ghost"
              :min="1"
              :max="5"
            />
            <UButton
              label="افزودن به سبد خرید"
              variant="soft"
              color="primary"
              class="cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
