import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the context
const CartContext = createContext();

// Cart provider component
export const CartProvider = ({ children }) => {
  // Retrieve the customerId from localStorage
  const customerId = localStorage.getItem('customerId');
  
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem(`cart_${customerId}`)) || []);

  useEffect(() => {
    const storedCartItems = JSON.parse(localStorage.getItem(`cart_${customerId}`)) || [];
    setCartItems(storedCartItems);
  }, [customerId]);

  const updateCart = (foodId, foodName, price, quantity) => {
    const updatedCart = [...cartItems];
    const existingItemIndex = updatedCart.findIndex(item => item.foodId === foodId);

    if (!quantity || isNaN(quantity)) {
      quantity = 1; // Default to 1 if the quantity is invalid
    }

    if (existingItemIndex !== -1) {
      // Correctly update the quantity by adding the new quantity
      updatedCart[existingItemIndex].quantity += quantity;
    } else {
      // If item does not exist, add it to the cart with the specified quantity
      updatedCart.push({ foodId, foodName, price, quantity });
    }

    setCartItems(updatedCart);
    localStorage.setItem(`cart_${customerId}`, JSON.stringify(updatedCart));
  };

  const removeItem = (foodId) => {
    const updatedCart = cartItems.filter(item => item.foodId !== foodId);
    setCartItems(updatedCart);
    localStorage.setItem(`cart_${customerId}`, JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(`cart_${customerId}`);
  };

  return (
    <CartContext.Provider value={{ cartItems, updateCart, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use the cart context
export const useCart = () => useContext(CartContext);
