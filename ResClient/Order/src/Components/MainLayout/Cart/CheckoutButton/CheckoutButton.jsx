import React from 'react';
import styles from './CheckoutButton.module.css'; 
import confirm from './confirm.png'

const CheckoutButton = ({ onCheckout }) => {
  return (
    <button className={styles.checkoutBtn} onClick={onCheckout}>
      <img
        src={confirm}
        alt="Confirm Icon"
        className={styles.checkoutBtnImage}
      />
      Checkout
    </button>
  );
};

export default CheckoutButton;
