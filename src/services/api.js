// src/services/api.js
export async function fetchProducts() {
  const response = await fetch("https://api01.f8team.dev/api/products");
  if (!response.ok) {
    throw new Error("Không thể tải danh sách sản phẩm");
  }
  return await response.json(); // Trả về toàn bộ object result
}
