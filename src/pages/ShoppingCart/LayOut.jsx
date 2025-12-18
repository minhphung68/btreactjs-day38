import React from "react";
import Header from "../../components/Header/Header";
import ShoppingCart from "./index"; // Chính là file index.jsx bạn vừa gửi

export default function ShoppingCartLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Header chứa logo và icon Giỏ hàng (Badge + Dropdown) */}
      <Header />

      {/* 2. Danh sách sản phẩm từ file index.jsx của bạn */}
      <main className="py-8">
        <ShoppingCart />
      </main>
    </div>
  );
}
