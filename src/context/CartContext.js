// CartContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const userId = localStorage.getItem("userId"); // dynamic user
  const [cart, setCart] = useState([]);

  // 🔹 Fetch cart
  const fetchCartFromBackend = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/cart/${userId}`);
      const data = await res.json();
      console.log("data", data)
      setCart(data); // data contains cartId, productId, quantity, price, image, etc.
    } catch (err) {
      console.log("Error fetching cart:", err);
    }
  };


  useEffect(() => {

    fetchCartFromBackend();
  }, []);



  console.log("cartsproducts", cart)
  // 🔹 Add item to cart
  const addToCart = async (product) => {
    try {
      await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: product.id,
        }),
      });

      fetchCartFromBackend();
    } catch (err) {
      console.log("Add to cart error:", err);
    }
  };

  // 🔹 Update Quantity (Needs cartId from backend)
  const updateQty = async (cartId, quantity) => {
    try {
      await fetch(`http://localhost:5000/api/cart/update/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });

      fetchCartFromBackend();
    } catch (err) {
      console.log("Update qty error:", err);
    }
  };

  // 🔹 Remove item (needs cartId)
  const removeFromCart = async (cartId) => {
    try {
      await fetch(`http://localhost:5000/api/cart/remove/${cartId}`, {
        method: "DELETE",
      });

      fetchCartFromBackend();
    } catch (err) {
      console.log("Remove item error:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        fetchCartFromBackend,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
