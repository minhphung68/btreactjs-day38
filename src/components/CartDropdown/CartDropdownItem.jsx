import React from "react";
import PropTypes from "prop-types";
import { useCart } from "../../hooks/useCart";

function CartDropdownItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-between border-b border-gray-50 py-3 last:border-0">
      <div className="flex flex-1 flex-col pr-2">
        <span className="line-clamp-1 text-sm font-semibold text-gray-800">
          {item.name}
        </span>
        <span className="text-xs text-gray-500">
          {Number(item.price).toLocaleString()}đ x {item.quantity}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Cụm nút +/- */}
        <div className="flex items-center rounded-md border border-gray-200 bg-gray-50 text-xs">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="px-2 py-1 hover:bg-gray-200"
          >
            -
          </button>
          <span className="min-w-[20px] text-center font-bold">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="px-2 py-1 hover:bg-gray-200"
          >
            +
          </button>
        </div>

        {/* Nút xóa */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-lg text-red-500 hover:text-red-700"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

CartDropdownItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default CartDropdownItem;
