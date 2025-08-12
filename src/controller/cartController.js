import { toast } from 'sonner';

export const removeFromCart = (cartItems, productId) => {
  return cartItems.filter((item) => item.id !== productId);
};

export const addItemToCart = (state, product) => {
  const alreadyInCart = state.totalItems?.some((item) => item.id === product.id);

  if (!alreadyInCart) {
    const updatedCart = [...state.totalItems, { ...product, quantity: 1 }];
    toast.success("✅ Product added successfully");
    return {
      totalItems: updatedCart,
      totalItemsLength: updatedCart.length,
    };
  }
  toast.error("⚠️ Product already in cart");
  return state;
};

export const decrementQuantityInCart = (state, productId) => {
  const updatedCart = state.totalItems
    .map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : item.quantity }
        : item
    )
    .filter((item) => item.quantity > 0);

  if (updatedCart.length < state.totalItems.length) {
    toast.success("🗑️ Product removed from cart");
  } else {
    toast.success("🔻 Product quantity decreased");
  }

  return {
    totalItems: updatedCart,
    totalItemsLength: updatedCart.length,
  };
};

export const incrementQuantityInCart = (state, productId) => {
  const updatedCart = state.totalItems.map((item) =>
    item.id === productId
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  toast.success("🔼 Product quantity increased");
  return {
    totalItems: updatedCart,
    totalItemsLength: updatedCart.length,
  };
};

export const getProductByIdFromStore = (state, id) => {
  return state.products.find((product) => product.id === id);
};

export const removeItemFromCart = (state, productId) => {
  const updatedCart = removeFromCart(state.totalItems, productId);
  toast.success("🗑️ Product removed from cart");
  return {
    totalItems: updatedCart,
    totalItemsLength: updatedCart.length,
  };
};

export const clearCartItems = () => {
  toast.success("🛒 Cart cleared");
  return {
    totalItems: [],
    totalItemsLength: 0,
  };
};
