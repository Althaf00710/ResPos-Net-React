import React, { useState, useEffect } from 'react';
import styles from './TransactionModal.module.css'; 
import Dropdown from '../../Common/Dropdown/Dropdown';  

const TransactionModal = ({ isOpen, onClose, onSubmit, categories }) => {
  const [date, setDate] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Set today's date when the modal opens
      const today = new Date().toISOString().split('T')[0];
      setDate(today);
      setCategoryId('');  // Clear category selection
      setNote('');
      setAmount('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ensure categoryId is selected
    if (!categoryId) {
      alert("Please select a category.");
      return;
    }

    const transactionData = {
      date,
      transactionCategoryId: parseInt(categoryId),  
      description: note,
      amount: parseFloat(amount),
      userId: 8  
    };

    onSubmit(transactionData);  // Call the onSubmit function with the form data
    onClose();  // Close the modal after submission
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>Add Transaction</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <Dropdown
              label="Category"
              options={categories.map(cat => ({ id: cat.transactionCategoryId, name: cat.name }))}
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="note">Note:</label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={250}
              placeholder="Enter a note (optional)"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="amount">Amount:</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0"
              placeholder="Enter amount"
              required
            />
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

export default TransactionModal;
