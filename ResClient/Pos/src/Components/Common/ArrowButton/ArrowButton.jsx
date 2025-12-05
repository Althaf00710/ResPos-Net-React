import React from 'react';
import styles from './ArrowButton.module.css';  

const ArrowButton = ({ isRotated, onClick }) => {
  return (
    <button onClick={onClick} className={styles.arrowBtn}>
      <span className={`${styles.arrowIcon} ${isRotated ? styles.rotate : ''}`}>&#9660;</span>
    </button>
  );
};

export default ArrowButton;
