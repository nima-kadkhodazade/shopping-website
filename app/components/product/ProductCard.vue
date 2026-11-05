<script setup lang="ts">
import { Heart, ShoppingCart, CircleCheck } from "@lucide/vue";
import { formatPrice } from "#imports";
import { ref } from "#imports";

const props = defineProps<{
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}>();

const isActive = ref(false);
function toggleFav() {
  isActive.value = !isActive.value;
}

const toast = useToast();
function addCartItem() {
  useCart().addToCart({
    id: props.id,
    name: props.name,
    price: props.price,
    quantity: 1,
  });

  toast.add({
    title: "موفقیت",
    description: "به سبد خرید اضافه شد",
    icon: CircleCheck,
  });
}
</script>
<template>
  <div
    class="bg-transparent hover:bg-[#2A6B5C] transition-colors p-3 rounded-2xl"
  >
    <article
      style="width: 400px; height: auto"
      class="p-5 flex rounded-xl flex-col gap-5 bg-text-green text-bg-green"
    >
      <div>
        <NuxtImg
          :src="props.image"
          height="400"
          width="400"
          loading="lazy"
          class="aspect-square object-contain rounded-2xl transition-all"
        />
      </div>
      <div class="flex flex-row-reverse justify-between items-center">
        <button
          @click="toggleFav"
          class="cursor-pointer outline-none hover:bg-bg-green hover:text-text-green p-1 rounded transition-colors"
        >
          <Heart :fill="isActive ? 'currentColor' : 'none'" />
        </button>
        <div class="flex flex-col items-center cursor-default select-none">
          <span> {{ props.name }} </span>
          <span v-if="props.stock > 0">{{ formatPrice(props.price) }}</span>
          <span v-else>ناموجود</span>
        </div>
        <UButton
          @click="addCartItem"
          :disabled="props.stock == 0"
          class="cursor-pointer active:bg-bg-green active:opacity-80 text-bg-green disabled:bg-transparent disabled:text-bg-green bg-text-green outline-none hover:bg-bg-green hover:text-text-green p-1 rounded transition-colors"
        >
          <ShoppingCart />
        </UButton>
      </div>
    </article>
  </div>
</template>
