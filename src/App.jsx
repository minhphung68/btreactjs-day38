import { NavLink, Routes, Route, Navigate } from "react-router-dom";

import CounterPage from "./pages/Counter/index.jsx";
import CountDownPage from "./pages/CountDown/index.jsx";
import ShoppingCartPage from "./pages/ShoppingCart/index.jsx";
import ShoppingCartLayout from "./pages/ShoppingCart/LayOut.jsx";
// 1. Import CartProvider từ đúng thư mục yêu cầu
import { CartProvider } from "./contexts/CartContext/Provider.jsx";

function App() {
  return (
    // 2. Bọc toàn bộ ứng dụng bằng CartProvider để quản lý giỏ hàng toàn cục
    <CartProvider>
      <div className="p-6">
        <nav className="mb-6 flex gap-4">
          <NavLink
            to="/counter"
            className={({ isActive }) =>
              `rounded px-4 py-2 ${isActive ? "bg-blue-600 text-white" : "bg-gray-200"}`
            }
          >
            Bài 1 - Counter
          </NavLink>
          <NavLink
            to="/countdown"
            className={({ isActive }) =>
              `rounded px-4 py-2 ${isActive ? "bg-blue-600 text-white" : "bg-gray-200"}`
            }
          >
            Bài 2 - Count Down
          </NavLink>
          <NavLink
            to="/shopping-cart"
            className={({ isActive }) =>
              `rounded px-4 py-2 ${isActive ? "bg-blue-600 text-white" : "bg-gray-200"}`
            }
          >
            Bài 3 - Shopping Cart
          </NavLink>
        </nav>

        <Routes>
          {/* Tự động điều hướng về trang counter hoặc trang bất kỳ bạn muốn khi vào "/" */}
          <Route path="/" element={<Navigate to="/shopping-cart" />} />

          <Route path="/counter" element={<CounterPage />} />
          <Route path="/countdown" element={<CountDownPage />} />

          {/* 3. Bổ sung Route cho trang Shopping Cart */}
          <Route path="/shopping-cart" element={<ShoppingCartLayout />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
