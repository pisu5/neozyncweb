import React, { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Home from "./pages/Home";

import Products from "./pages/Products";

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* ⭐ Tenant/API testing dashboard */}
        
          <Route path="/products" element={<Products/>} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
