import React from 'react';
import Modal from 'react-modal'; 
import styles from './AddressesModal.module.css'; 

const AddressesModal = ({ isOpen, onClose, title, addresses }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Addresses Modal"
      ariaHideApp={false} 
      style={{
        content: {
          width: '400px', 
          maxWidth: '90%', 
          margin: 'auto', 
          padding: '20px', 
          position: 'relative', 
        },
      }}
    >
      <h2>{title}</h2>
      <button onClick={onClose} className={styles.closeButton}>X</button>

      <table className={styles.addressesTable}>
        <thead>
          <tr>
            <th>No</th>
            <th>Street</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {addresses && addresses.length > 0 ? (
            addresses.map((address, index) => (
              <tr key={address.id}>
                <td>{index + 1}</td>
                <td>{address.street}</td>
                <td>{address.city}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No addresses available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </Modal>
  );
};

export default AddressesModal;
