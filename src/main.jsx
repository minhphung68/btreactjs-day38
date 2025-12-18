import { StrictMode } from "react";
import { createRoot, ReactDOM } from "react-dom/client";
import App from "./App.jsx";
// BrowserRouter should be imported from react-router-dom (not react-router)
import { BrowserRouter } from "react-router-dom";
import React from "react";
import { CartProvider } from "./contexts/CartContext/Provider.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>,

  // </StrictMode>,
);
