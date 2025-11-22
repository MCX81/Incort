import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<div className="container mx-auto px-4 py-20"><h1 className="text-3xl font-bold">Lista Dorințe - În Curând</h1></div>} />
          <Route path="/account" element={<div className="container mx-auto px-4 py-20"><h1 className="text-3xl font-bold">Contul Meu - În Curând</h1></div>} />
          <Route path="/orders" element={<div className="container mx-auto px-4 py-20"><h1 className="text-3xl font-bold">Comenzile Mele - În Curând</h1></div>} />
          <Route path="/login" element={<div className="container mx-auto px-4 py-20"><h1 className="text-3xl font-bold">Autentificare - În Curând</h1></div>} />
          <Route path="/checkout" element={<div className="container mx-auto px-4 py-20"><h1 className="text-3xl font-bold">Finalizare Comandă - În Curând</h1></div>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
