import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './component/home';
import About from './component/about';
import Product from './component/product';
import Contact from './component/contact';
function App() {
  return (
    <BrowserRouter>
      
      <nav>
        <Link to="/home">Home</Link>  
        <Link to="/about">About</Link> 
        <Link to="/product">Product</Link>  
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;