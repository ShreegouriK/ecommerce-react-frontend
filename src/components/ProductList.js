import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { useSearch } from "../context/searchContext";


export default function ProductList() {
    const { searchTerm } = useSearch();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
      });
  }, []);


   const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  console.log(products)
  console.log("filteredProducts", filteredProducts)
  return (
    <div style={{ display: "flex", flexWrap: "wrap", flexDirection:"center",gap: 20 }}>

       {filteredProducts.length === 0 ? (
        <h2 style={{ textAlign: "center", color: "#555" }}>
          ❌ No Products Found
        </h2>
      ) : (
        <div style={{ 
          display: "flex", 
          flexWrap: "wrap", 
          gap: 20,
          justifyContent: "flex-start"
        }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
     
    </div>
  );
}
