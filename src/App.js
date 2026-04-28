import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './component/home';
import About from './component/about';
import Product from './component/product';
import Contact from './component/contact';

function App() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="flex justify-between items-center max-w-5xl mx-auto">
          
          <h1 className="text-xl font-bold">Ingabire Solange</h1>

          <div className="space-x-6">
            <Link className="hover:text-yellow-300" to="/home">Home</Link>
            <Link className="hover:text-yellow-300" to="/about">About</Link>
            <Link className="hover:text-yellow-300" to="/product">Product</Link>
            <Link className="hover:text-yellow-300" to="/contact">Contact</Link>
          </div>

        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;