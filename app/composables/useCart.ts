import { computed, onMounted, watch } from "vue";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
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
    localStorage.setItem("cart", JSON.stringify(cartItems.value));
  };
  const loadCart = () => {
    try {
      const cart = localStorage.getItem("cart");

      if (cart) {
        const data = JSON.parse(cart);
        cartItems.value = data;
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  };
  const addToCart = (item: CartItem) => {
    const existingItem = cartItems.value.find(
      (product) => product.id === item.id,
    );
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      cartItems.value.push(item);
    }
    console.log("Cart items: ", cartItems.value);
  };

  const increaseQuantity = (item: CartItem["id"]) => {
    const findItem = cartItems.value.find((product) => product.id === item);
    if (findItem) {
      ++findItem.quantity;
    } else {
      console.log("Product not found in cart.");
    }
    console.log("Product quantity increased successfully: ", cartItems.value);
  };

  const decreaseQuantity = (item: CartItem["id"]) => {
    const findItem = cartItems.value.find((product) => product.id === item);
    if (findItem) {
      if (findItem.quantity >= 2) {
        --findItem.quantity;
      } else {
        console.log("Minimum quantity reached.");
      }
    } else {
      console.log("Product not found in cart.");
    }
    console.log("Product quantity decreased successfully.", cartItems.value);
  };

  const removeFromCart = (id: number) => {
    const findIndexItem = cartItems.value.findIndex(
      (product) => product.id === id,
    );
    if (findIndexItem >= 0) {
      cartItems.value.splice(findIndexItem, 1);
    } else {
      console.log("Product not found in cart.");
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
