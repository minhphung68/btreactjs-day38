import React, { useEffect, useState } from "react";
import { fetchProducts } from "../../services/api";
import ProductCard from "../../components/ProductCard/ProductCard";

export default function ShoppingCart() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const result = await fetchProducts();
        console.log("Dữ liệu thực tế:", result);

        // Thử các tầng truy cập dựa trên ảnh console của bạn
        const list =
          result?.data?.items || result?.data?.data?.items || result?.items;

        if (Array.isArray(list)) {
          setProducts(list);
        } else {
          console.error(
            "Vẫn không tìm thấy mảng items. Cấu trúc nhận được là:",
            result,
          );
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  if (loading)
    return <div className="p-8 text-center">Đang tải sản phẩm...</div>;
  if (error)
    return <div className="p-8 text-center text-red-500">Lỗi: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-center text-3xl font-extrabold text-gray-900 uppercase">
        Danh sách sản phẩm
      </h1>

      {/* Quan trọng: Class grid giúp chia 4 cột trên máy tính */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.isArray(products) &&
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </div>
  );
}
