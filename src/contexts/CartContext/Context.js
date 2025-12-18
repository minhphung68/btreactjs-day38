import { createContext } from "react";

// Bước 1: Khởi tạo Context với giá trị mặc định undefined
// Giá trị này sẽ được cung cấp bởi CartProvider
export const CartContext = createContext(undefined);
