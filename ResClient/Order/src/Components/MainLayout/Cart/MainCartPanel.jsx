import React, { useState } from 'react';
import Panel from './Panel/Panel';
import CartView from './CartView/CartView';
import OrderConfirmationView from './OrderConfirmationView/OrderConfirmationView';
import { useCart } from './CartContext';
import { createOrder } from '../../../API/OrderAPI';

const MainCartPanel = ({ isPanelOpen, togglePanel }) => {
  const { cartItems, updateCart, removeItem, clearCart } = useCart();  // Get cart context data
  const [isOrderConfirmation, setIsOrderConfirmation] = useState(false); // State for toggling the view

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      console.log("No Food is Selected. Add a Food to Save.");
      return;
    }
    setIsOrderConfirmation(true); 
  };

  const handleConfirmOrder = async (orderType, notice, selectedAddressId, deliveryChargePercentage) => {
    const customerId = Number(localStorage.getItem('customerId')); // Convert to Number
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const orderData = {
        customerId,  // Already a number
        customerAddressId: orderType === 'delivery' ? Number(selectedAddressId) : 0, // Convert to Number
        status: 'Confirmed',  // String
        cash: Number(totalAmount.toFixed(2)), // Convert to Number with two decimal precision
        card: 0, // Already a number
        deposit: 0, // Already a number
        notice: notice || "", // String
        orderType: orderType === 'delivery' ? 0 : 1, // 0 for Delivery, 1 for Takeaway
        orderMethod: 0, // Already a number
        subTotal: Number(totalAmount.toFixed(2)), // Convert to Number with two decimal precision
        serviceCharge: 0, // Already a number
        deliveryFee: orderType === 'delivery' ? Number(deliveryChargePercentage.toFixed(2)) : 0, // Convert to Number with two decimal precision
        orderItems: cartItems.map(item => ({
            foodItemId: Number(item.foodId), // Convert to Number
            quantity: Number(item.quantity), // Convert to Number
            price: Number(item.price.toFixed(2)) // Convert to Number with two decimal precision
        }))
    };

    try {
        const response = await createOrder(orderData);

        if (response.id) {
            console.log('Order created successfully:', response);
            clearCart(); // Clear the cart after successful order
            togglePanel(); // Close the cart panel after successful order
        } else {
            console.error('Failed to create order:', response.message);
        }
    } catch (error) {
        console.error('Error during checkout:', error);
    }
};



  const handleBackToCart = () => {
    setIsOrderConfirmation(false); // Return to the cart view
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Panel isOpen={isPanelOpen} onClose={togglePanel}>
      {!isOrderConfirmation ? (
        <CartView
          cartItems={cartItems}
          totalItems={totalItems}
          totalAmount={totalAmount}
          onCheckout={handleCheckout}
          onUpdateCart={updateCart}
          onRemoveItem={removeItem}
        />
      ) : (
        <OrderConfirmationView
          totalAmount={totalAmount}
          onConfirmOrder={handleConfirmOrder}
          onBackToCart={handleBackToCart}
        />
      )}
    </Panel>
  );
};

export default MainCartPanel;
