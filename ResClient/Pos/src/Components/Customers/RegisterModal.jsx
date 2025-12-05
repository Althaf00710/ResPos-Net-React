import React, { useState } from 'react';
import styles from './RegisterModal.module.css'; 

function RegisterModal({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (name && phoneNumber && email) {
      const newCustomer = { name:name, phonenumber: phoneNumber,email: email };
      onSubmit(newCustomer);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>Register New Customer</h2>
        <div className={styles.inputGroup}>
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className={styles.inputGroup}>
          <label>Phone Number</label>
          <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
        </div>
        <div className={styles.inputGroup}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className={styles.modalActions}>
          <button onClick={handleSubmit} className={styles.submitButton}>Register</button>
          <button onClick={onClose} className={styles.cancelButton}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default RegisterModal;
