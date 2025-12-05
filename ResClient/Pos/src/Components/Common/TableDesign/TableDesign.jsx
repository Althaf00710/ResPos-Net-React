import React from 'react';
import styles from './TableDesign.module.css';  // Import the CSS Module

const TableDesign = ({ children }) => {
  return (
    <table className={styles.tableDesign}>
      {children}
    </table>
  );
};

export default TableDesign;
