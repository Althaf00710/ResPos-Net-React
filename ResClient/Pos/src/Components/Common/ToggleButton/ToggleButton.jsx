import React from 'react';
import styles from './ToggleButton.module.css';  // Import the CSS Module

const ToggleButton = ({ checked, onChange }) => {
  return (
    <label className={styles.switch}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className={styles.input}  // Add this to ensure the input is styled
      />
      <span className={`${styles.slider} ${styles.round}`}></span>
    </label>
  );
};

export default ToggleButton;
