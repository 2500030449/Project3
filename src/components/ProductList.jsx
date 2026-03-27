import { memo } from "react";
import ProductCard from "./ProductCard";
import Loader from "./Loader";

const ProductList = ({ products, loading, addToCart }) => {   // ✅ ADD addToCart

  if (loading) return <Loader />;

  if (!products.length)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        No Results Found
      </p>
    );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "20px",
        padding: "20px",
        justifyItems: "center",
      }}
    >
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          addToCart={addToCart}   // ✅ PASS FUNCTION HERE
        />
      ))}
    </div>
  );
};

export default memo(ProductList);