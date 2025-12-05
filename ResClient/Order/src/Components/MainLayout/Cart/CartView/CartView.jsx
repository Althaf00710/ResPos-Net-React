import React from 'react';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import CheckoutButton from '../CheckoutButton/CheckoutButton';
import styles from './CartView.module.css'; // Import the CSS module

const CartView = ({ cartItems, totalItems, totalAmount, onCheckout, onUpdateCart, onRemoveItem }) => {
  return (
    <div id="cartView" className={styles.cartView}>
      <div id="cartItems" className={styles.cartItems}>
        {cartItems.map(item => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateCart={onUpdateCart}
            onRemoveItem={onRemoveItem}
          />
        ))}
      </div>
      <CartSummary totalItems={totalItems} totalAmount={totalAmount} />
      <div className={styles.checkoutBtnContainer}>
        <CheckoutButton onCheckout={onCheckout} />
      </div>
    </div>
  );
};

export default CartView;
