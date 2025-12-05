import React from 'react';
import styles from './CheckoutButton.module.css';

const CheckoutButton = ({ onCheckout, onCancel }) => {
  return (
    <div className={styles.buttonContainer}>
      <button className={styles.cancelButton} onClick={onCancel}>
        Cancel
      </button>
      <button className={styles.saveButton} onClick={onCheckout}>
        Save
      </button>
    </div>
  );
};

export default CheckoutButton;
