// import React, { useState } from 'react';
// import { CartProvider } from './context/CartContext';
// import Navbar from './components/Navbar';
// import ProductList from './components/ProductList';
// import Cart from './components/Cart';
// import OrderConfirmation from './components/OrderConfirmation';
// import './index.css';
// import Login from './components/login';

// function App() {

//  const [loggedIn, setLoggedIn] = useState(
//     // !!localStorage.getItem("token") // auto login if token exists
//   );

//   const [showCart, setShowCart] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [orderConfirmed, setOrderConfirmed] = useState(false);

//   const handleOrderSuccess = () => {
//     setOrderConfirmed(true);
//     setShowCart(false);
//   };

//   const handleBackHome = () => {
//     setOrderConfirmed(false);
//     setShowCart(false);
//   };

//   // -------------------------
//   // SHOW ONLY LOGIN FIRST
//   // -------------------------
//   if (!loggedIn) {
//     return <Login onLoginSuccess={() => setLoggedIn(true)} />;
//   }

//   return (
//     <CartProvider>
//       <Navbar onCartClick={() => setShowCart(!showCart)} onSearchChange={setSearchTerm} />
      
//       {orderConfirmed ? (
//         <OrderConfirmation onBackHome={handleBackHome} />
//       ) : showCart ? (
//         <Cart onOrderSuccess={handleOrderSuccess} />
//       ) : (
//         <ProductList searchTerm={searchTerm} />
//       )}
//     </CartProvider>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/route";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
