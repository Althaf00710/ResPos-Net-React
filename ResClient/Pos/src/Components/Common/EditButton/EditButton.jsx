import React from 'react';
import styles from './EditButton.module.css';  // Import the CSS Module
import Edit from './editing.png';

const EditButton = ({ onClick }) => {
  return (
    <button onClick={onClick} className={styles.editBtn}>
      <img src={Edit} alt="Edit" />
    </button>
  );
};

export default EditButton;
