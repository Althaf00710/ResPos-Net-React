import React, { useState, useEffect } from 'react';
import styles from './CategoryModal.module.css';

const CategoryModal = ({ onClose, onSubmit, category, isSubcategory = false }) => {
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    if (category) {
      setCategoryName(category.name || '');  // Set an empty string if adding a new subcategory
    }
  }, [category]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(categoryName);
  };

  const modalTitle = category && category.name
    ? `Edit ${isSubcategory ? 'Subcategory' : 'Category'}`
    : `Add New ${isSubcategory ? 'Subcategory' : 'Category'}`;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>{modalTitle}</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            value={categoryName} 
            onChange={(e) => setCategoryName(e.target.value)} 
            placeholder={`${isSubcategory ? 'Subcategory' : 'Category'} Name`} 
            required 
            className={styles.inputField}
          />
          <div className={styles.modalActions}>
            <button type="button" onClick={onClose} className={styles.cancelButton}>Cancel</button>
            <button type="submit" className={styles.submitButton}>{category && category.name ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryModal;