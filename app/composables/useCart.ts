import { computed, onMounted, watch } from "vue";

export interface CartItem {
  variant_id: number;
  product_id: number;
  name: string;
  variant_title: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
}

const isValidProduct = (value: unknown): value is CartItem => {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const product = value as Record<string, unknown>;
  if (
    typeof product.variant_id !== "number" ||
    typeof product.product_id !== "number" ||
    typeof product.name !== "string" ||
    typeof product.variant_title !== "string" ||
    typeof product.price !== "number" ||
    typeof product.quantity !== "number" ||
    typeof product.stock !== "number" ||
    typeof product.image !== "string"
  )
    return false;
  if (
    !Number.isInteger(product.variant_id) ||
    !Number.isInteger(product.product_id) ||
    product.variant_id <= 0 ||
    product.product_id <= 0 ||
    !product.name.trim() ||
    !product.variant_title.trim() ||
    !product.image.trim() ||
    !Number.isFinite(product.price) ||
    !Number.isInteger(product.quantity) ||
    !Number.isInteger(product.stock) ||
    product.stock < 0
  )
    return false;
  if (
    product.price < 0 ||
    product.quantity <= 0 ||
    product.quantity > product.stock
  )
    return false;

  return true;
};

export function useCart() {
  const isCartLoaded = useState<boolean>("cart-loaded", () => false);
  const cartItems = useState<CartItem[]>("cart-item", () => []);
  onMounted(() => {
    if (!isCartLoaded.value) {
      loadCart();
      isCartLoaded.value = true;
    }
  });

  watch(
    cartItems,
    () => {
      if (isCartLoaded.value) {
        saveCart();
      }
    },
    { deep: true },
  );
  const saveCart = () => {
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems.value));
    } catch (error) {
      console.error("Error:", error);
    }
  };
  const loadCart = () => {
    try {
      const cart = localStorage.getItem("cart");
      if (cart) {
        const data = JSON.parse(cart);
        if (!Array.isArray(data) || !data.every(isValidProduct)) {
          localStorage.removeItem("cart");
          return false;
        }
        cartItems.value = data;
      }
    } catch (error) {
      localStorage.removeItem("cart");
      console.error("Failed to load cart:", error);
    }
  };
  const addToCart = (item: CartItem): boolean => {
    if (!isValidProduct(item)) {
      console.error("Invalid cart item.");
      return false;
    }
    const existingItem = cartItems.value.find(
      (product) => product.variant_id === item.variant_id,
    );
    if (existingItem) {
      if (existingItem.quantity + item.quantity <= existingItem.stock) {
        existingItem.quantity += item.quantity;
      } else {
        console.log("Product stock not enough");
        return false;
      }
    } else {
      cartItems.value.push({ ...item });
    }
    console.log("Cart items: ", cartItems.value);
    return true;
  };

  const increaseQuantity = (item: CartItem["variant_id"]): boolean => {
    const findItem = cartItems.value.find(
      (product) => product.variant_id === item,
    );
    if (!findItem) return false;
    if (findItem.quantity < findItem.stock) {
      ++findItem.quantity;
      console.log("Product quantity increased successfully: ", cartItems.value);
      return true;
    } else {
      console.log("Product stock not enough");
      return false;
    }
  };

  const decreaseQuantity = (item: CartItem["variant_id"]) => {
    const findItem = cartItems.value.find(
      (product) => product.variant_id === item,
    );
    if (findItem) {
      if (findItem.quantity >= 2) {
        --findItem.quantity;
      } else {
        console.log("Minimum quantity reached.");
      }
    } else {
      console.log("Product not found in cart.");
      return;
    }
    console.log("Product quantity decreased successfully.", cartItems.value);
  };

  const removeFromCart = (id: CartItem["variant_id"]) => {
    const findIndexItem = cartItems.value.findIndex(
      (product) => product.variant_id === id,
    );
    if (findIndexItem >= 0) {
      cartItems.value.splice(findIndexItem, 1);
    } else {
      console.log("Product not found in cart.");
      return;
    }
    console.log("Product Deleted.", cartItems.value);
  };

  const cartTotal = computed(() =>
    cartItems.value.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0),
  );

  return {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
    loadCart,
  };
}
