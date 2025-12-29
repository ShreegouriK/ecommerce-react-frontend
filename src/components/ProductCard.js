import React from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  console.log("productscard", product)
  const { addToCart } = useCart();
  return (
    <div
   style={{
        border: "1px solid #ddd",
        borderRadius: 10,
        padding: 15,
        width: 260,
        background: "#fff",
        boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",

      }}
    >
      <img src={product.image} alt={product.name} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }} />
      <h3 style={{ margin: '10px 0 6px' }}>{product.name}</h3>
      <p style={{ margin: '0 0 10px' }}>₹{product.price}</p>
      <button onClick={() => addToCart(product)} style={{
        background: '#28a745', color: '#fff', border: 'none', padding: '8px 10px', borderRadius: 6, cursor: 'pointer'
      }}>
        Add to Cart
      </button>
    </div>
  );
}
