import { ref } from "vue";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const cartItems = ref([] as CartItem[]);

export function useCart() {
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
      return "Product not found in cart.";
    }
    console.log("Product quantity increased successfully: ", cartItems.value);
  };

  const decreaseQuantity = (item: CartItem["id"]) => {
    const findItem = cartItems.value.find((product) => product.id === item);
    if (findItem) {
      if (findItem.quantity >= 2) {
        --findItem.quantity;
      } else {
        return "Minimum quantity reached.";
      }
    } else {
      return "Product not found in cart.";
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
      return "Product not found in cart.";
    }
    console.log("Product Deleted.", cartItems.value);
  };

  return {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  };
}
