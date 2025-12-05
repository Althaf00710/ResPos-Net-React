import React from 'react';
import styles from './DropDown.module.css';  // Import the CSS Module

const Dropdown = ({ label, options, value, onChange }) => {
  return (
    <div className={styles.dropdown}>
      <label className={styles.dropdownLabel}>{label}:</label>
      <select className={styles.dropdownSelect} value={value} onChange={onChange}>
        {options.map(option => (
          <option key={option.id} value={option.id}>{option.name}</option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
