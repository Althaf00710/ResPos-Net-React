import React, { useState, useEffect } from 'react';
import styles from './BankAccountsModal.module.css';  // Import your styles for the modal

const BankAccountModal = ({ isOpen, onClose, onSubmit, existingData }) => {
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  useEffect(() => {
    if (existingData) {
      setBankName(existingData.bankName || '');
      setAccountNumber(existingData.accountNumber || '');
    }
  }, [existingData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      bankName,
      accountNumber
    };
    onSubmit(formData);  // Pass form data to parent component's submit handler
    onClose();  // Close the modal
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>{existingData ? 'Edit Bank Account' : 'Add Bank Account'}</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="bankName">Bank Name:</label>
            <input
              type="text"
              id="bankName"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              required
              maxLength="50"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="accountNumber">Account Number:</label>
            <input
              type="text"
              id="accountNumber"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
              maxLength="20"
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

export default BankAccountModal;
