import React from "react";
import { useCartStore } from "../../models/store/cartStore";
import usePageMeta from "../../hooks/usePageMeta";

const CartPage = () => {
  usePageMeta('cart', '/contact-favicon.png');

  const {
    totalItems,
    removeItem,
    clearCart,
    incrementQuantity,
    decrementQuantity,
  } = useCartStore();

  const totalPrice = totalItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {totalItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {totalItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b pb-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                  <p className="text-gray-800 font-semibold mt-1">
                    ${item.price.toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decrementQuantity(item.id)}
                      className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      −
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => incrementQuantity(item.id)}
                      className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <p className="text-lg font-bold">
              Total: ${totalPrice.toFixed(2)}
            </p>
            <div className="flex gap-4">
              <button
                onClick={clearCart}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
              >
                Clear Cart
              </button>
              <button
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
