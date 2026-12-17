<script setup lang="ts">
import { Heart, ShoppingCart, CircleCheck } from "@lucide/vue";
import { formatPrice } from "#imports";
import { ref } from "#imports";
import type { ProductType, ProductVariant } from "#imports";
import { getDefaultVariant } from "#imports";
const { addToCart } = useCart();

const props = defineProps<{
  id: number;
  name: string;
  slug: string;
  image: string;
  product_type: ProductType;
  variants: ProductVariant[];
}>();

const defaultVariant = computed<ProductVariant | null>(() =>
  getDefaultVariant(props.variants),
);
const router = useRouter();
const toast = useToast();

const isActive = ref(false);
function toggleFav() {
  isActive.value = !isActive.value;
}

function addCartItem() {
  if (props.product_type === "variable") {
    router.push(`/products/${props.slug}`);
    return;
  }
  if (props.variants.length !== 1) {
    console.error("Simple product must have exactly one variant");
    return;
  }
  if (!defaultVariant.value) return;
  const success = addToCart({
    variant_id: defaultVariant.value.id,
    product_id: props.id,
    name: props.name,
    variant_title: defaultVariant.value.title,
    price: defaultVariant.value.price,
    quantity: 1,
    stock: defaultVariant.value.stock,
    image: props.image,
  });
  if (!success) return;
  toast.add({
    title: "موفقیت",
    description: "به سبد خرید اضافه شد",
    icon: CircleCheck,
  });
}
</script>
<template>
  <article
    style="width: 310px; height: auto"
    class="flex rounded-xl flex-col bg-text-green group overflow-hidden cursor-pointer text-bg-green"
  >
    <NuxtLink>
      <NuxtImg
        :src="props.image"
        height="400"
        width="400"
        loading="lazy"
        class="aspect-square object-contain group-hover:scale-105 transition-all"
      />
    </NuxtLink>
    <div
      class="flex flex-row-reverse items-center justify-around p-5 rounded-b-xl"
    >
      <button
        @click="toggleFav"
        class="cursor-pointer outline-none hover:bg-bg-green hover:text-text-green p-2 rounded-full transition-colors"
      >
        <Heart :fill="isActive ? 'currentColor' : 'none'" />
      </button>
      <div class="flex flex-col items-center cursor-default select-none">
        <span class="select-none">
          {{ props.name }}
        </span>
        <span v-if="defaultVariant">{{
          formatPrice(defaultVariant.price)
        }}</span>
        <span v-else>ناموجود</span>
      </div>
      <UButton
        @click="addCartItem"
        :disabled="props.product_type === 'simple' && !defaultVariant"
        class="cursor-pointer p-2 rounded-full bg-transparent active:bg-bg-green active:opacity-80 text-bg-green disabled:bg-transparent disabled:text-bg-green outline-none hover:bg-bg-green hover:text-text-green transition-colors"
      >
        <ShoppingCart />
      </UButton>
    </div>
  </article>
</template>
