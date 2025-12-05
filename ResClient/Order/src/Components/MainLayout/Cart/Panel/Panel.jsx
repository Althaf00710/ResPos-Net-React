import React from 'react';
import styles from './Panel.module.css'; 

const Panel = ({ isOpen, onClose, children }) => {
  return (
    <div className={`${styles.panelContainer} ${isOpen ? styles.panelOpen : ''}`}> 
      <div className={styles.panelHeader}>
        <button className={styles.closeBtn} onClick={onClose}>
          X
        </button>
        <h2 className={styles.panelTitle}>Your Cart</h2>
      </div>
      {children}
    </div>
  );
};

export default Panel;
