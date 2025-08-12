'use client';

import { useCartStore } from "../models/store/cartStore";

export const AddToCartButton = ({ product }) => {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <button
            onClick={() => addItem(product)}
            className="w-full bg-blue-600 cursor-pointer text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
            Add to Cart
        </button>
    );
};