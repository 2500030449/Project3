import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import SearchPage from "./pages/SearchPage";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";

function App() {
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // ✅ REMOVE FROM CART
  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  return (
    <>
      {/* ✅ Navbar */}
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* 🔥 FIXED LINE (IMPORTANT) */}
        <Route 
          path="/search" 
          element={<SearchPage addToCart={addToCart} />} 
        />

        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* ✅ CART PAGE */}
        <Route 
          path="/cart" 
          element={
            <CartPage 
              cart={cart} 
              removeFromCart={removeFromCart} 
            />
          } 
        />
      </Routes>
    </>
  );
}

export default App;