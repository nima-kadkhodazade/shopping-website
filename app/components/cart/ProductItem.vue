<script setup lang="ts">
const item = defineProps<{
  variant_id: number;
  product_id: number;
  name: string;
  variant_title: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
}>();
const quantity = defineModel<number>("quantity", { required: true });
const subtotal = computed(() => item.price * quantity.value);
</script>
<template>
  <tr class="text-center border-t">
    <td class="flex gap-7 items-center p-3">
      <NuxtImg
        :src="item.image"
        width="100"
        height="100"
        loading="lazy"
        class="aspect-square object-contain group-hover:scale-105 rounded-t-xl transition-all"
      />
      <div class="flex flex-col items-start gap-2 select-none">
        <span>
          {{ item.name }}
        </span>
        <span class="text-gray-400 text-sm select-none">
          {{ item.variant_title }}
        </span>
        <button class="text-red-500 text-xs cursor-pointer hover:underline">
          حذف محصول
        </button>
      </div>
    </td>
    <td class="p-3">
      <UInputNumber
        color="neutral"
        v-model="quantity"
        :min="1"
        :max="item.stock"
      />
    </td>
    <td class="p-3 select-none">{{ formatPrice(item.price) }}</td>
    <td class="p-3 select-none">{{ formatPrice(subtotal) }}</td>
  </tr>
</template>
