import React from 'react';
import styles from './CartItem.module.css';
import minus from './minus.png';
import plus from './plus.png';
import delete1 from './delete1.png';

const CartItem = ({ item, onUpdateCart, onRemoveItem }) => {
  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateCart(item.foodId, item.foodName, item.price, - 1); 
    }
  };

  const handleIncrease = () => {
    onUpdateCart(item.foodId, item.foodName, item.price, + 1); 
  };

  const handleRemove = () => {
    onRemoveItem(item.foodId);
  };

  return (
    <div className={styles.cartItem}>
      <div className={styles.cartItemDetails}>
        <div className={styles.cartItemName}>{item.foodName}</div>
        <div className={styles.cartItemControls}>
          <div className={styles.cartItemPrice}>Rs. {item.price}</div>
          <div className={styles.cartItemQuantity}>
            <button onClick={handleDecrease} className={`${styles.cartItemButton} ${styles.minus}`}>
              <img src={minus} alt="Decrease Quantity" className={styles.cartItemButtonImage} />
            </button>
            <input
              type="number"
              value={item.quantity || 1} // Ensure a default value if quantity is null or NaN
              readOnly
              className={styles.cartItemQuantityInput}
            />
            <button onClick={handleIncrease} className={`${styles.cartItemButton} ${styles.plus}`}>
              <img src={plus} alt="Increase Quantity" className={styles.cartItemButtonImage} />
            </button>
          </div>
          <div className={styles.cartItemRemove} onClick={handleRemove}>
            <img src={delete1} alt="Remove Item" className={styles.cartItemRemoveImage} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
