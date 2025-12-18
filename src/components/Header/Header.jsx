import React from "react";
import { useCart } from "../../hooks/useCart";
import CartDropdown from "../CartDropdown/CartDropdown";

const ShoppingCartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

export default function Header() {
  const { totalQuantity } = useCart();

  return (
    <header className="sticky top-0 z-[100] bg-gray-900 p-4 text-white shadow-xl">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-blue-400">
          F8 SHOP
        </h1>

        {/* Khối group bao quanh icon và dropdown */}
        <div className="group relative">
          <button className="relative flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 transition hover:bg-gray-700">
            <ShoppingCartIcon />
            <span className="text-sm font-medium">Giỏ hàng</span>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-gray-900">
                {totalQuantity}
              </span>
            )}
          </button>

          {/* Lớp Overlay: invisible và opacity-0 mặc định, hiện khi cha (group) được hover */}
          <div className="invisible absolute top-full right-0 z-[101] w-[350px] opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
            <div className="pt-2">
              {" "}
              {/* Khoảng đệm để không bị mất hover khi di chuột */}
              <CartDropdown />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
