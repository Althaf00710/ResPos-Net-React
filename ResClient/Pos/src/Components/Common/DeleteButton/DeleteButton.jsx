import React from 'react';
import styles from './DeleteButton.module.css';  // Import the CSS Module
import Delete from './delete1.png';

const DeleteButton = ({ onClick }) => {
  return (
    <button onClick={onClick} className={styles.deleteBtn}>
      <img src={Delete} alt="Delete" />
    </button>
  );
};

export default DeleteButton;
