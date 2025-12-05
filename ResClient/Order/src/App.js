import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MainLayout from './Components/MainLayout/MainLayout';
import Home from './Pages/Home/Home';
import Menu from './Pages/Menu/Menu';
import About from './Pages/About/About';
import Customer from './Pages/Customer/Customer';
import { CartProvider } from './Components/MainLayout/Cart/CartContext';
import './App.css';

const App = () => {
  return (
    <CartProvider>  
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/customer" element={<Customer />} />
          </Routes>
        </MainLayout>
      </Router>
    </CartProvider>
  );
};

export default App;
