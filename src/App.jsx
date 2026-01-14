import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SpeakerScroll from './components/SpeakerScroll';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Story from './components/Story';
import Contact from './components/Contact';
import ProductDetails from './components/ProductDetails';

function App() {
  return (
    <main className="w-full bg-[#050505] min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<SpeakerScroll />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/story" element={<Story />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
  );
}

export default App;
