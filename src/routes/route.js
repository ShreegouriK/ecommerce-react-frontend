import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import OrderConfirmation from "../components/OrderConfirmation";
import Navbar from "../components/Navbar";
import Login from "../components/login";
import { CartProvider } from "../context/CartContext";
import { SearchProvider } from "../context/searchContext";
import CheckOut from "../components/checkOut"
import OrderSuccess from "../components/OrderConfirmation";
import MyOrders from "../components/MyOrders";

export default function AppRoutes() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleOrderSuccess = () => {
    setOrderConfirmed(true);
    setShowCart(false);
  };

  const handleBackHome = () => {
    setOrderConfirmed(false);
    setShowCart(false);
  };

  // 📌 If NOT logged in → only show Login page
  if (!loggedIn) {
    return <Login onLoginSuccess={() => setLoggedIn(true)} />;
  }

  return (
    <SearchProvider >
    <CartProvider>
      <Navbar
        onCartClick={() => setShowCart(!showCart)}
        onSearchChange={setSearchTerm}
      />

      <Routes>

<Route path="/checkOut" element={<CheckOut />} />
    <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/my-order" element={<MyOrders />} />




        {/* 🏠 HOME PAGE → Products */}
        <Route path="/" element={<ProductList searchTerm={searchTerm} />} />

        {/* 🛒 CART PAGE */}
        <Route
          path="/cart"
          element={<Cart onOrderSuccess={handleOrderSuccess} />}
        />

        {/* ✔ ORDER CONFIRMATION */}
        <Route
          path="/order-success"
          element={<OrderConfirmation onBackHome={handleBackHome} />}
        />

        {/* ❌ WRONG URL → Redirect to home */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </CartProvider>
    </SearchProvider>
  );
}
