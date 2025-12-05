import React from 'react';
import styles from './Modal.module.css';

const ReviewModal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>Close</button>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default ReviewModal;
