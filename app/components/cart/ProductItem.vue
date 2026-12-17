<script setup lang="ts">
import { formatPrice } from '#imports';

const props = defineProps<{
  variant_id: number;
  product_id: number;
  name: string;
  variant_title: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
}>();
const emit = defineEmits<{
  increase: [variantId: number];
  decrease: [variantId: number];
  remove: [variantId: number];
}>();
const subtotal = computed(() => props.price * props.quantity);
</script>
<template>
  <tr class="text-center border-t">
    <td class="flex gap-7 items-center justify-center p-3">
      <NuxtImg
        :src="props.image"
        width="100"
        height="100"
        loading="lazy"
        class="aspect-square object-contain group-hover:scale-105 rounded-xl transition-all"
      />
      <div class="flex flex-col items-start gap-2 select-none">
        <span>
          {{ props.name }}
        </span>
        <span class="text-gray-400 text-sm select-none">
          {{ props.variant_title }}
        </span>
        <button
          @click="emit('remove', props.variant_id)"
          class="text-red-500 text-xs cursor-pointer hover:underline"
        >
          حذف محصول
        </button>
      </div>
    </td>
    <td class="p-3">
      <div class="flex justify-center gap-5">
        <UButton
          size="xs"
          color="neutral"
          :disabled="props.quantity >= props.stock"
          @click="emit('increase', props.variant_id)"
        >
          +
        </UButton>

        <span>{{ props.quantity }}</span>

        <UButton
          size="xs"
          color="neutral"
          :disabled="props.quantity <= 1"
          @click="emit('decrease', props.variant_id)"
        >
          -
        </UButton>
      </div>
    </td>
    <td class="p-3 select-none">{{ formatPrice(props.price) }}</td>
    <td class="p-3 select-none">{{ formatPrice(subtotal) }}</td>
  </tr>
</template>
