import { create } from 'zustand';
import { products } from '../data/data';
import {
  addItemToCart,
  getProductByIdFromStore,
  removeItemFromCart,
  clearCartItems,
  incrementQuantityInCart,
  decrementQuantityInCart
} from '../../controller/cartController';

export const useCartStore = create((set, get) => ({
  products,
  items: products,
  totalItems: [],
  totalItemsLength: 0,

  addItem: (product) => set((state) => addItemToCart(state, product)),
  incrementQuantity: (productId) =>
    set((state) => incrementQuantityInCart(state, productId)),
  decrementQuantity: (productId) =>
    set((state) => decrementQuantityInCart(state, productId)),

  getProductById: (id) => getProductByIdFromStore(get(), id),

  removeItem: (productId) => set((state) => removeItemFromCart(state, productId)),

  clearCart: () => set(clearCartItems()),
}));
