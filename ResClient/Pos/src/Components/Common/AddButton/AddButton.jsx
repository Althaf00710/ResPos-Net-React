import React from 'react';
import styles from './AddButton.module.css';  

const AddButton = ({ onClick }) => {
  return (
    <button onClick={onClick} className={styles.addButton}>
      Add New
    </button>
  );
};

export default AddButton;
