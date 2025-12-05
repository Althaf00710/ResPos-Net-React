import React from 'react';
import styles from './CartSummary.module.css'; 

const CartSummary = ({ totalItems, totalAmount }) => {
  return (
    <div className={styles.cartSummary}>
      <table className={styles.cartSummaryTable}>
        <tr className={styles.cartSummaryRowOdd}>
          <td className={styles.cartSummaryCell}>Total Items:</td>
          <td className={styles.cartSummaryCellRight}>{totalItems}</td>
        </tr>
        <tr>
          <td className={styles.cartSummaryCell}>Total Amount:</td>
          <td className={styles.cartSummaryCellRight}>Rs. {totalAmount.toFixed(2)}</td>
        </tr>
      </table>
    </div>
  );
};

export default CartSummary;
