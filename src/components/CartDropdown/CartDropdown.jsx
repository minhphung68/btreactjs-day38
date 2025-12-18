import React from "react";
import { useCart } from "../../hooks/useCart";
import CartDropdownItem from "./CartDropdownItem";

export default function CartDropdown() {
  const { items, totalPrice, clearCart } = useCart();

  return (
    <div className="ring-opacity-5 rounded-xl border border-gray-200 bg-white p-4 text-gray-800 shadow-2xl ring-1 ring-black">
      <h3 className="mb-4 border-b pb-2 text-lg font-bold text-gray-900">
        Giỏ hàng của bạn
      </h3>

      {items.length === 0 ? (
        <p className="py-8 text-center text-gray-500 italic">
          Your cart is empty.
        </p>
      ) : (
        <>
          <div className="custom-scrollbar max-h-64 overflow-y-auto pr-2">
            {items.map((item) => (
              <CartDropdownItem key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-4 border-t pt-4">
            <div className="mb-4 flex items-center justify-between text-lg font-bold">
              <span className="text-gray-600">Total:</span>
              <span className="text-blue-600">
                {totalPrice.toLocaleString()}đ
              </span>
            </div>
            <button
              onClick={clearCart}
              className="w-full rounded-lg bg-red-500 py-2.5 text-sm font-bold text-white transition hover:bg-red-600"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
