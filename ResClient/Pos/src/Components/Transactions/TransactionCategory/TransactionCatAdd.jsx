import React, { useState, useEffect } from 'react';
import styles from './TransactionCatAdd.module.css'; 

const TransactionCategoryModal = ({ isOpen, onClose, onSubmit, existingData }) => {
  const [name, setName] = useState('');
  const [transactionType, setTransactionType] = useState(0); 
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (existingData) {
      setName(existingData.name || '');
      setTransactionType(existingData.transactionType !== undefined ? existingData.transactionType : 0);
      setDescription(existingData.description || '');
    }
  }, [existingData]);
  

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = { name, transactionType: Number(transactionType), description };
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>{existingData ? 'Edit' : 'Add'} Transaction Category</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="transactionType">Transaction Type:</label>
            <select
              id="transactionType"
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              required
            >
              <option value={0}>Income</option>
              <option value={1}>Expense</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            ></textarea>
          </div>
          <div className={styles.modalActions}>
            <button type="submit" className={styles.submitButton}>Save</button>
            <button type="button" className={styles.cancelButton} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionCategoryModal;
