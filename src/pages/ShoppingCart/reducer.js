// Hàm tiện ích để làm tròn ố
const roundCurency = (num) => Math.round(num * 100) / 100;

// Tính toán lại tổng tiền và tổng số lượng sau khi items thay đổi
const caculateTotals = (items) => {
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  return {
    totalPrice: roundCurency(totalPrice),
    totalQuantity,
  };
};

// Khởi tạo state ban đầu , cố gắng load từ localStorage
const getInitialState = () => {
  if (typeof window !== "undefined") {
    const saveCart = localStorage.getItem("shopping_cart");
    if (saveCart) {
      try {
        const parsedCart = JSON.parse(saveCart);
        //Đảm bảo cấu trúc state hợp lệ
        if (parsedCart.items) {
          return {
            ...parsedCart,
            ...caculateTotals(parsedCart.items), // Tái tính toán để đảm bảo chính xác
          };
        }
      } catch (error) {
        console.error("Lỗi khi khôi phục giỏ hàng từ localStorage", error);
      }
    }
  }
  //State mặc định nếu không có dữ liệu hoặc lỗi
  return {
    items: [],
    totalPrice: 0,
    totalQuantity: 0,
  };
};

export const initialState = getInitialState();

export function cartReducer(state, action) {
  let newItems;

  switch (action.type) {
    case "ADD_TO_CART": {
      const { product } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === product.id,
      );

      if (existingItemIndex > -1) {
        //Cập nhật số lượng
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        // Thêm mới
        newItems = [...state.items, { ...product, quantity: 1 }];
      }
      break;
    }

    case "REMOVE_FROM_CART": {
      const { productId } = action.payload;
      newItems = state.items.filter((item) => item.id !== productId);
      break;
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        //Nếu số lượng <= 0, xóa sản phẩm
        return cartReducer(state, {
          type: "REMOVE_FROM_CART",
          payload: { productId },
        });
      }

      const existingItemIndex = state.items.findIndex(
        (item) => item.id === productId,
      );

      if (existingItemIndex > -1) {
        newItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: quantity } : item,
        );
      } else {
        newItems = state.items; // không tìm thấy , giữ nguyên
      }
      break;
    }

    case "CLEAR_CART": {
      newItems = [];
      break;
    }

    default:
      return state; // luôn trả về state hiện tại cho các action không xác định
  }

  // Sau khi có newItems, tính toán lại tổng tiền và số lượng
  const totals = caculateTotals(newItems);

  return {
    ...state,
    items: newItems,
    ...totals,
  };
}
