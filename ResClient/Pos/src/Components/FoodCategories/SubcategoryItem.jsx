import React from 'react';
import EditButton from '../Common/EditButton/EditButton';
import DeleteButton from '../Common/DeleteButton/DeleteButton';
import styles from './SubcategoryItem.module.css';  // Import the CSS Module

const SubcategoryItem = ({ subcategory, onEdit, onDelete }) => {
  return (
    <div className={styles.subcategoryItem}>
      <span className={styles.subcategoryName}>{subcategory.name}</span>
      <div className={styles.subcategoryActions}>
        <EditButton onClick={onEdit} />
        <DeleteButton onClick={onDelete} />
      </div>
    </div>
  );
};

export default SubcategoryItem;
