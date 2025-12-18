import React, { useReducer, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { CartContext } from "./Context";
import { cartReducer, initialState } from "../../pages/ShoppingCart/reducer";

//Nơi sử dụng useReducer và useEffect để lưu state vào localStorage
const CART_STORAGE_KEY = "shopping_cart";

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Tự động lưu vào localStorage mỗi khi state.items thay đổi
  useEffect(() => {
    //Chỉ lưu items để tránh lưu totalPrice/totalQuantity có thể lỗi thời
    // totalPrice/totalQuantity sẽ được tính toán lại khi load từ localStorage
    const stateToSave = {
      items: state.items,
    };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(stateToSave));
  }, [state.items]);
  // Chỉ cần theo dõi items, totalPrice và totalQuantity được tính toán từ items

  // Các Action Creators (Methods)
  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product },
    });
  };

  const removeFromCart = (productId) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { productId },
    });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { productId, quantity },
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  // Giá trị Context được cung cấp
  const contextValue = useMemo(
    () => ({
      items: state.items,
      totalPrice: state.totalPrice,
      totalQuantity: state.totalQuantity,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [state.items, state.totalPrice, state.totalQuantity],
  );

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
