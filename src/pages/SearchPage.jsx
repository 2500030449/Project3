import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import PriceFilter from "../components/PriceFilter";
import RatingFilter from "../components/RatingFilter";
import ProductList from "../components/ProductList";
import { useProducts } from "../hooks/useProducts";

const SearchPage = () => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    price: "",
    rating: "",
  });

  const { data: products, loading } = useProducts(filters);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f6d365, #fda085, #a1c4fd)",
        backgroundSize: "400% 400%",
        animation: "gradientBG 20s ease infinite",
        padding: "20px",
      }}
    >
      <Header
        title="Search Products"
        subtitle="Filter and find your favorite products quickly"
      />

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          margin: "20px 0",
          backgroundColor: "rgba(255,255,255,0.9)",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        {/* Each filter wrapped in same-width container */}
        <div style={{ flex: "1 1 200px", minWidth: "200px" }}>
          <SearchBar filters={filters} setFilters={setFilters} />
        </div>
        <div style={{ flex: "1 1 200px", minWidth: "200px" }}>
          <CategoryFilter filters={filters} setFilters={setFilters} />
        </div>
        <div style={{ flex: "1 1 200px", minWidth: "200px" }}>
          <PriceFilter filters={filters} setFilters={setFilters} />
        </div>
        <div style={{ flex: "1 1 200px", minWidth: "200px" }}>
          <RatingFilter filters={filters} setFilters={setFilters} />
        </div>
      </div>

      {/* Product List */}
      <ProductList products={products} loading={loading} />

      {/* Global button/input styling */}
      <style>
        {`
          @keyframes gradientBG {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }

          /* Uniform button styles inside filters */
          button, input, select {
            width: 100%;
            padding: 10px 15px;
            border-radius: 8px;
            border: 1px solid #ccc;
            background-color: #fff;
            cursor: pointer;
            box-sizing: border-box;
            font-size: 14px;
          }

          button:hover {
            background-color: #f0f0f0;
          }

          input:focus, select:focus {
            outline: 2px solid #a1c4fd;
            border-color: #a1c4fd;
          }
        `}
      </style>
    </div>
  );
};

export default SearchPage;