import React from "react";
import PropTypes from "prop-types";
import { useCart } from "../../hooks/useCart";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      {/* Ảnh sản phẩm (Lấy từ API) */}
      <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      {/* Tên sản phẩm */}
      <h3 className="mb-2 line-clamp-2 h-12 text-sm font-bold text-gray-800">
        {product.name}
      </h3>

      {/* Giá và Nút bấm */}
      <div className="mt-auto flex items-center justify-between">
        <span className="text-lg font-black text-blue-600">
          {Number(product.price).toLocaleString()}đ
        </span>
        <button
          onClick={() => addToCart(product)}
          className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    image: PropTypes.string.isRequired, // Thêm validate cho image
  }).isRequired,
};

export default ProductCard;
