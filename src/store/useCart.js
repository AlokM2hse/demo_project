import { create } from "zustand";
import { cartController } from "../controllers/cartController";

export const useCart = create((set, get) => ({
    cartItems: [],
    cartCount: 0,
    cartTotal:0,


    addToCart: (product) => {
        const cartItems = get().cartItems;
        const newCartItems = cartController.addProduct(cartItems, product);
        set({
            cartItems: newCartItems,
            cartCount: newCartItems.reduce((count, item) => count + item.quantity, 0),
           cartTotal: cartController.calculateTotal(newCartItems)
        });
    },

    removeFromCart: (productId) => {
        const cartItems = get().cartItems;
        const newCartItems = cartController.removeProduct(cartItems, productId);
        set({
            cartItems: newCartItems,
            cartCount: newCartItems.reduce((count, item) => count + item.quantity, 0)
        });
    }
}));
