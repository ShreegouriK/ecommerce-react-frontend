import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/searchContext";



export default function Navbar({ onSearchChange,  }) {
  const { cart } = useCart();
  console.log("cart", cart)
  const navigate = useNavigate()
    const { setSearchTerm } = useSearch();
           console.log("setsearchterm", setSearchTerm)

 const logout = () => {
    localStorage.removeItem("token");
    navigate("/");       // go to login (because AppRoutes will show login when token missing)
    window.location.reload(); // to re-render AppRoutes
  };

  const goToCart =()=>{
    navigate("/cart")
  }


  return (
    <nav style={{ background: '#333', color: '#fff', padding: '12px 20px' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0 }}>🛍️ React E-Commerce</h2>

        <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />
        {/* <div>
          <button onClick={goToCart} style={{ padding: '8px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>
             Cart ({cart.reduce((s,p)=>s+p.quantity,0)})
          </button>
        </div> */}
          <div>
          <button onClick={goToCart} style={{ padding: '8px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>
Cart ({cart.reduce((s,p)=> s + Number(p.quantity || 0), 0)})

          </button>
        </div>
        
         <div>
          <button onClick={logout} style={{ padding: '8px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>
            {/* Cart ({cart.reduce((s,p)=>s+p.qty,0)}) */} logout
          </button>
        </div>
      </div>
    </nav>
  );
}
