import React from 'react';
import styles from './Modal.module.css'; // Import the CSS module

const Modal = ({ isOpen, onClose, children }) => {
  return (
    <div id="modal" className={`${styles.modalContainer_Modal} ${isOpen ? styles.modalShow_Modal : ''}`} onClick={onClose}>
      <div className={styles.modalContent_Modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.circle_Modal}></div>
        <span className={styles.closeButton_Modal} onClick={onClose}>
          &times;
        </span>
        {children}
      </div>
    </div>
  );
};

export default Modal;
